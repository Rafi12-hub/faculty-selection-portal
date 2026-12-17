const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { db } = require('../config/database');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const { getFacultyAvailability } = require('../utils/facultyAvailability');

let cachedCollegeLogoUri = '';
let cachedCseLogoUri = '';
try {
  const collegeLogoPath = path.join(__dirname, '../../public/college_logo.jpg');
  if (fs.existsSync(collegeLogoPath)) {
    cachedCollegeLogoUri = 'data:image/jpeg;base64,' + fs.readFileSync(collegeLogoPath).toString('base64');
  }
  const cseLogoPath = path.join(__dirname, '../../public/cse_logo.png');
  if (fs.existsSync(cseLogoPath)) {
    cachedCseLogoUri = 'data:image/png;base64,' + fs.readFileSync(cseLogoPath).toString('base64');
  }
} catch (e) {
  console.warn('[Reports] Could not preload logos:', e.message);
}

router.use(authenticateToken);
router.use(requireAdmin);

// GET /api/reports/dashboard-stats
router.get('/dashboard-stats', (req, res) => {
  try {
    const totalStudents = db.prepare('SELECT COUNT(*) as count FROM students').get().count;
    const totalFaculty = db.prepare('SELECT COUNT(*) as count FROM faculty').get().count;
    const totalSubjects = db.prepare('SELECT COUNT(*) as count FROM subjects').get().count;
    const totalMappings = db.prepare('SELECT COUNT(*) as count FROM faculty_subject_mappings').get().count;

    const capacitySum = db.prepare(`
      SELECT COALESCE(SUM(capacity), 0) as total 
      FROM faculty_subject_mappings 
      WHERE status = 'ACTIVE'
    `).get().total;

    const confirmedSelections = db.prepare(`
      SELECT COUNT(*) as count 
      FROM selections 
      WHERE status = 'CONFIRMED'
    `).get().count;

    const cancelledSelections = db.prepare(`
      SELECT COUNT(*) as count 
      FROM selections 
      WHERE status = 'CANCELLED'
    `).get().count;

    const totalAllocatedSeats = confirmedSelections;
    const totalAvailableSeats = Math.max(0, capacitySum - totalAllocatedSeats);

    // Active round summary
    const activeRound = db.prepare(`
      SELECT * FROM selection_rounds 
      WHERE status = 'ACTIVE' 
      ORDER BY created_at DESC 
      LIMIT 1
    `).get();

    res.json({
      success: true,
      stats: {
        total_students: totalStudents,
        total_faculty: totalFaculty,
        total_subjects: totalSubjects,
        total_mappings: totalMappings,
        total_available_seats: totalAvailableSeats,
        total_allocated_seats: totalAllocatedSeats,
        total_capacity: capacitySum,
        confirmed_selections: confirmedSelections,
        cancelled_selections: cancelledSelections
      },
      activeRound: activeRound || null
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve stats: ' + error.message });
  }
});

// GET /api/reports/faculty-allocations
router.get('/faculty-allocations', (req, res) => {
  try {
    const allocations = db.prepare(`
      SELECT 
        f.id as faculty_id,
        f.faculty_code,
        f.name as faculty_name,
        f.designation,
        f.specialization,
        s.id as subject_id,
        s.code as subject_code,
        s.name as subject_name,
        m.id as mapping_id,
        m.academic_year,
        m.semester,
        m.capacity,
        m.status as mapping_status,
        (
          SELECT COUNT(*) 
          FROM selections sel 
          WHERE sel.mapping_id = m.id AND sel.status = 'CONFIRMED'
        ) as allocated_seats
      FROM faculty_subject_mappings m
      JOIN faculty f ON m.faculty_id = f.id
      JOIN subjects s ON m.subject_id = s.id
      ORDER BY CAST(SUBSTR(f.faculty_code, 4) AS INTEGER) ASC, f.faculty_code ASC, m.academic_year ASC, m.semester ASC
    `).all();

    const enriched = allocations.map(a => {
      const availability = getFacultyAvailability(a.allocated_seats, a.capacity);
      return {
        ...a,
        ...availability,
        available_seats: Math.max(0, a.capacity - a.allocated_seats),
        occupancy_pct: a.capacity > 0 ? Math.round((a.allocated_seats / a.capacity) * 100) : 0
      };
    });

    res.json({ success: true, allocations: enriched });
  } catch (error) {
    console.error('Error fetching faculty allocations report:', error);
    res.status(500).json({ success: false, message: 'Report generation failed: ' + error.message });
  }
});

// GET /api/reports/subject-demand
router.get('/subject-demand', (req, res) => {
  try {
    const subjects = db.prepare(`
      SELECT 
        s.id,
        s.code,
        s.name,
        s.academic_year,
        s.semester,
        COUNT(DISTINCT m.faculty_id) as faculty_count,
        COALESCE(SUM(m.capacity), 0) as total_capacity,
        (
          SELECT COUNT(*) 
          FROM selections sel 
          WHERE sel.subject_id = s.id AND sel.status = 'CONFIRMED'
        ) as total_allocated,
        (
          SELECT COUNT(*) 
          FROM students stu 
          WHERE stu.academic_year = s.academic_year AND stu.semester = s.semester AND stu.status = 'ACTIVE'
        ) as eligible_students
      FROM subjects s
      LEFT JOIN faculty_subject_mappings m ON s.id = m.subject_id
      GROUP BY s.id
      ORDER BY s.academic_year ASC, s.semester ASC, s.code ASC
    `).all();

    const enriched = subjects.map(s => ({
      ...s,
      remaining_capacity: Math.max(0, s.total_capacity - s.total_allocated),
      fill_rate: s.total_capacity > 0 ? Math.round((s.total_allocated / s.total_capacity) * 100) : 0
    }));

    res.json({ success: true, subjects: enriched });
  } catch (error) {
    console.error('Error fetching subject demand report:', error);
    res.status(500).json({ success: false, message: 'Report generation failed: ' + error.message });
  }
});

// CSV Escape Helper
function escapeCSV(val) {
  if (val === null || val === undefined) return '""';
  const str = String(val).replace(/"/g, '""');
  return `"${str}"`;
}

// GET /api/reports/export-selections-excel - Download complete student selections in Excel format
router.get('/export-selections-excel', (req, res) => {
  try {
    const { academic_year, target_group } = req.query;

    let sql = `
      SELECT 
        sel.id as selection_id,
        stu.reg_no,
        stu.name as student_name,
        stu.academic_year,
        stu.semester,
        stu.section as cohort_group,
        sub.code as subject_code,
        sub.name as subject_name,
        f.faculty_code,
        f.name as faculty_name,
        f.designation as faculty_designation,
        sel.reserved_at,
        sel.status
      FROM selections sel
      JOIN students stu ON sel.student_id = stu.id
      JOIN subjects sub ON sel.subject_id = sub.id
      JOIN faculty f ON sel.faculty_id = f.id
      WHERE 1=1
    `;

    const params = [];
    if (academic_year && academic_year !== 'ALL') {
      sql += ` AND stu.academic_year = ?`;
      params.push(parseInt(academic_year, 10));
    }
    if (target_group && target_group !== 'ALL') {
      sql += ` AND stu.section = ?`;
      params.push(target_group);
    }

    sql += ` ORDER BY stu.academic_year ASC, stu.section ASC, stu.reg_no ASC, sub.code ASC`;

    const records = db.prepare(sql).all(...params);

    const headers = [
      'Sl. No',
      'Registration Number',
      'Student Name',
      'Academic Year',
      'Semester',
      'Cohort Group',
      'Subject Code',
      'Subject Name',
      'Faculty Code',
      'Assigned Faculty Name',
      'Designation',
      'Allocation Timestamp',
      'Selection Status'
    ];

    let csvContent = '\uFEFF' + headers.join(',') + '\r\n';

    records.forEach((r, idx) => {
      const row = [
        idx + 1,
        escapeCSV(r.reg_no),
        escapeCSV(r.student_name),
        escapeCSV(`Year ${r.academic_year}`),
        escapeCSV(`Sem ${r.semester}`),
        escapeCSV(r.cohort_group),
        escapeCSV(r.subject_code),
        escapeCSV(r.subject_name),
        escapeCSV(r.faculty_code),
        escapeCSV(r.faculty_name),
        escapeCSV(r.faculty_designation),
        escapeCSV(new Date(r.reserved_at).toLocaleString()),
        escapeCSV(r.status)
      ];
      csvContent += row.join(',') + '\r\n';
    });

    const filename = `RGMCET_Faculty_Selections_${new Date().toISOString().slice(0, 10)}.csv`;
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(csvContent);
  } catch (err) {
    console.error('Error generating selections Excel export:', err);
    res.status(500).send('Export failed: ' + err.message);
  }
});

// GET /api/reports/export-faculty-summary-excel - Download faculty seat allocations in Excel format
router.get('/export-faculty-summary-excel', (req, res) => {
  try {
    const { academic_year } = req.query;

    let sql = `
      SELECT 
        f.faculty_code,
        f.name as faculty_name,
        f.designation,
        sub.code as subject_code,
        sub.name as subject_name,
        m.academic_year,
        m.semester,
        m.target_group,
        m.capacity,
        (
          SELECT COUNT(*) 
          FROM selections sel 
          WHERE sel.mapping_id = m.id AND sel.status = 'CONFIRMED'
        ) as allocated_seats
      FROM faculty_subject_mappings m
      JOIN faculty f ON m.faculty_id = f.id
      JOIN subjects sub ON m.subject_id = sub.id
      WHERE 1=1
    `;

    const params = [];
    if (academic_year && academic_year !== 'ALL') {
      sql += ` AND m.academic_year = ?`;
      params.push(parseInt(academic_year, 10));
    }

    sql += ` ORDER BY m.academic_year ASC, m.semester ASC, sub.code ASC, CAST(SUBSTR(f.faculty_code, 4) AS INTEGER) ASC, f.faculty_code ASC`;

    const records = db.prepare(sql).all(...params);

    const headers = [
      'Sl. No',
      'Faculty Code',
      'Faculty Name',
      'Designation',
      'Subject Code',
      'Subject Name',
      'Year',
      'Semester',
      'Target Cohort',
      'Total Capacity',
      'Allocated Seats',
      'Remaining Seats',
      'Occupancy %'
    ];

    let csvContent = '\uFEFF' + headers.join(',') + '\r\n';

    records.forEach((r, idx) => {
      const remaining = Math.max(0, r.capacity - r.allocated_seats);
      const occupancy = r.capacity > 0 ? Math.round((r.allocated_seats / r.capacity) * 100) : 0;
      const row = [
        idx + 1,
        escapeCSV(r.faculty_code),
        escapeCSV(r.faculty_name),
        escapeCSV(r.designation),
        escapeCSV(r.subject_code),
        escapeCSV(r.subject_name),
        escapeCSV(`Year ${r.academic_year}`),
        escapeCSV(`Sem ${r.semester}`),
        escapeCSV(r.target_group),
        r.capacity,
        r.allocated_seats,
        remaining,
        `${occupancy}%`
      ];
      csvContent += row.join(',') + '\r\n';
    });

    const filename = `RGMCET_Faculty_Capacity_Summary_${new Date().toISOString().slice(0, 10)}.csv`;
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(csvContent);
  } catch (err) {
    console.error('Error generating faculty summary Excel export:', err);
    res.status(500).send('Export failed: ' + err.message);
  }
});

// GET /api/reports/export-students-excel - Download student list in Excel format
router.get('/export-students-excel', (req, res) => {
  try {
    const { academic_year, section } = req.query;

    let sql = `
      SELECT 
        s.id,
        s.reg_no,
        s.name,
        s.academic_year,
        s.semester,
        s.section,
        s.email,
        s.status,
        (
          SELECT COUNT(*)
          FROM selections sel
          WHERE sel.student_id = s.id AND sel.status = 'CONFIRMED'
        ) as confirmed_choices
      FROM students s
      WHERE 1=1
    `;

    const params = [];
    if (academic_year && academic_year !== 'ALL') {
      sql += ` AND s.academic_year = ?`;
      params.push(parseInt(academic_year, 10));
    }
    if (section && section !== 'ALL') {
      sql += ` AND s.section = ?`;
      params.push(section);
    }

    sql += ` ORDER BY s.academic_year ASC, s.section ASC, s.reg_no ASC`;

    const records = db.prepare(sql).all(...params);

    const headers = [
      'Sl. No',
      'Registration Number',
      'Student Name',
      'Academic Year',
      'Semester',
      'Cohort Group',
      'College Email',
      'Account Status',
      'Confirmed Selections'
    ];

    let csvContent = '\uFEFF' + headers.join(',') + '\r\n';

    records.forEach((r, idx) => {
      const row = [
        idx + 1,
        escapeCSV(r.reg_no),
        escapeCSV(r.name),
        escapeCSV(`Year ${r.academic_year}`),
        escapeCSV(`Sem ${r.semester}`),
        escapeCSV(r.section),
        escapeCSV(r.email),
        escapeCSV(r.status),
        r.confirmed_choices
      ];
      csvContent += row.join(',') + '\r\n';
    });

    const filename = `RGMCET_Registered_Students_${new Date().toISOString().slice(0, 10)}.csv`;
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(csvContent);
  } catch (err) {
    console.error('Error generating students Excel export:', err);
    res.status(500).send('Export failed: ' + err.message);
  }
});

// GET /api/reports/export-unselected-students-excel - Download students who have not selected faculty or have incomplete selections
router.get('/export-unselected-students-excel', (req, res) => {
  try {
    const { academic_year, section } = req.query;

    let stuSql = `
      SELECT 
        s.id,
        s.reg_no,
        s.name,
        s.academic_year,
        s.semester,
        s.section as cohort_group,
        s.email,
        s.status
      FROM students s
      WHERE 1=1
    `;
    const params = [];
    if (academic_year && academic_year !== 'ALL') {
      stuSql += ` AND s.academic_year = ?`;
      params.push(parseInt(academic_year, 10));
    }
    if (section && section !== 'ALL') {
      stuSql += ` AND s.section = ?`;
      params.push(section);
    }
    stuSql += ` ORDER BY s.academic_year ASC, s.semester ASC, s.section ASC, s.reg_no ASC`;
    const allStudents = db.prepare(stuSql).all(...params);

    const activeSubjects = db.prepare(`
      SELECT id, code, name, academic_year, semester, elective_group
      FROM subjects
      WHERE status = 'ACTIVE'
      ORDER BY academic_year, semester, code
    `).all();

    const curriculumMap = {};
    for (const sub of activeSubjects) {
      const key = `${sub.academic_year}_${sub.semester}`;
      if (!curriculumMap[key]) {
        curriculumMap[key] = { core: [], electives: {} };
      }
      if (!sub.elective_group || sub.elective_group === 'NONE' || sub.elective_group === '') {
        curriculumMap[key].core.push(sub);
      } else {
        if (!curriculumMap[key].electives[sub.elective_group]) {
          curriculumMap[key].electives[sub.elective_group] = [];
        }
        curriculumMap[key].electives[sub.elective_group].push(sub);
      }
    }

    const allSelections = db.prepare(`
      SELECT sel.student_id, sel.subject_id, sub.code as subject_code, sub.name as subject_name, sub.elective_group
      FROM selections sel
      JOIN subjects sub ON sel.subject_id = sub.id
      WHERE sel.status = 'CONFIRMED'
    `).all();

    const selectionsByStudent = {};
    for (const sel of allSelections) {
      if (!selectionsByStudent[sel.student_id]) {
        selectionsByStudent[sel.student_id] = [];
      }
      selectionsByStudent[sel.student_id].push(sel);
    }

    const pendingStudents = [];

    for (const stu of allStudents) {
      const key = `${stu.academic_year}_${stu.semester}`;
      const curr = curriculumMap[key] || { core: [], electives: {} };
      
      const requiredCoreCount = curr.core.length;
      const electiveGroupKeys = Object.keys(curr.electives);
      const requiredElectiveCount = electiveGroupKeys.length;
      const totalRequired = requiredCoreCount + requiredElectiveCount;

      const studentSels = selectionsByStudent[stu.id] || [];
      const confirmedCount = studentSels.length;

      // Include student if they have incomplete selections (< totalRequired) or 0 selections
      if (confirmedCount < totalRequired || totalRequired === 0) {
        const missingList = [];
        for (const core of curr.core) {
          const hasChosen = studentSels.some(s => s.subject_id === core.id);
          if (!hasChosen) {
            missingList.push(core.code || core.name);
          }
        }
        for (const eg of electiveGroupKeys) {
          const hasChosenElective = studentSels.some(s => s.elective_group === eg);
          if (!hasChosenElective) {
            const label = eg === 'OE1' ? 'Prof. Elective-I (OE1)' : (eg === 'OE2' ? 'Prof. Elective-II (OE2)' : eg);
            missingList.push(label);
          }
        }

        const pendingCount = totalRequired - confirmedCount;
        const statusLabel = confirmedCount === 0 ? 'NOT STARTED' : 'INCOMPLETE';

        pendingStudents.push({
          reg_no: stu.reg_no,
          name: stu.name,
          academic_year: stu.academic_year,
          semester: stu.semester,
          cohort_group: stu.cohort_group,
          email: stu.email || `${stu.reg_no.toLowerCase()}@rgmcet.edu.in`,
          required_courses: totalRequired,
          selected_courses: confirmedCount,
          pending_courses: pendingCount > 0 ? pendingCount : 0,
          status_label: statusLabel,
          missing_courses: missingList.join(', ') || 'All Courses Pending',
          account_status: stu.status
        });
      }
    }

    const headers = [
      'Sl. No',
      'Registration Number',
      'Student Name',
      'Academic Year',
      'Semester',
      'Cohort Group',
      'College Email',
      'Required Courses',
      'Selected Courses',
      'Pending Courses Count',
      'Selection Status',
      'Pending / Missing Courses',
      'Account Status'
    ];

    let csvContent = '\uFEFF' + headers.join(',') + '\r\n';

    pendingStudents.forEach((p, idx) => {
      const row = [
        idx + 1,
        escapeCSV(p.reg_no),
        escapeCSV(p.name),
        escapeCSV(`Year ${p.academic_year}`),
        escapeCSV(`Sem ${p.semester}`),
        escapeCSV(p.cohort_group),
        escapeCSV(p.email),
        p.required_courses,
        p.selected_courses,
        p.pending_courses,
        escapeCSV(p.status_label),
        escapeCSV(p.missing_courses),
        escapeCSV(p.account_status)
      ];
      csvContent += row.join(',') + '\r\n';
    });

    const filename = `RGMCET_Pending_Students_Selection_${new Date().toISOString().slice(0, 10)}.csv`;
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(csvContent);
  } catch (err) {
    console.error('Error generating pending students Excel export:', err);
    res.status(500).send('Export failed: ' + err.message);
  }
});

// Helper functions for official RGMCET-CSE roster document formatting
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatYearSemRoman(year, sem) {
  const romanMap = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' };
  const y = romanMap[parseInt(year, 10)] || String(year || '');
  const sNum = parseInt(sem, 10);
  const s = sNum ? (sNum % 2 === 1 ? 'I' : 'II') : 'II';
  return `${y}-${s}`;
}

function formatGroupLetter(grp) {
  if (!grp) return 'All';
  const g = String(grp).trim();
  if (g === 'Group 1' || g === 'Group A' || g === 'A') return 'A';
  if (g === 'Group 2' || g === 'Group B' || g === 'B') return 'B';
  return g;
}

// GET /api/reports/export-faculty-roster - Official RGMCET-CSE formatted student roster (Print/PDF or Word .doc)
router.get('/export-faculty-roster', (req, res) => {
  try {
    const { academic_year, target_group, subject_id, faculty_id, format = 'print' } = req.query;

    let sql = `
      SELECT 
        stu.reg_no,
        stu.name as student_name,
        stu.academic_year,
        stu.semester,
        stu.section as student_group,
        sub.id as subject_id,
        sub.code as subject_code,
        sub.name as subject_name,
        f.id as faculty_id,
        f.faculty_code,
        f.name as faculty_name,
        COALESCE(m.target_group, stu.section) as roster_group
      FROM selections sel
      JOIN students stu ON sel.student_id = stu.id
      JOIN subjects sub ON sel.subject_id = sub.id
      JOIN faculty f ON sel.faculty_id = f.id
      LEFT JOIN faculty_subject_mappings m ON sel.mapping_id = m.id
      WHERE sel.status = 'CONFIRMED'
    `;

    const params = [];
    if (academic_year && academic_year !== 'ALL') {
      sql += ` AND stu.academic_year = ?`;
      params.push(parseInt(academic_year, 10));
    }
    if (target_group && target_group !== 'ALL') {
      sql += ` AND (stu.section = ? OR m.target_group = ?)`;
      params.push(target_group, target_group);
    }
    if (subject_id && subject_id !== 'ALL') {
      sql += ` AND sub.id = ?`;
      params.push(parseInt(subject_id, 10));
    }
    if (faculty_id && faculty_id !== 'ALL') {
      sql += ` AND f.id = ?`;
      params.push(parseInt(faculty_id, 10));
    }

    sql += `
      ORDER BY 
        stu.academic_year ASC,
        stu.semester ASC,
        sub.name ASC,
        stu.section ASC,
        CAST(SUBSTR(f.faculty_code, 4) AS INTEGER) ASC,
        f.name ASC,
        stu.reg_no ASC
    `;

    const records = db.prepare(sql).all(...params);

    // Group into distinct Faculty + Subject + Group + Year/Sem rosters
    const groupsMap = new Map();
    for (const r of records) {
      const grpKey = `${r.academic_year}|${r.semester}|${r.student_group}|${r.subject_id}|${r.faculty_id}`;
      if (!groupsMap.has(grpKey)) {
        groupsMap.set(grpKey, {
          academic_year: r.academic_year,
          semester: r.semester,
          groupLetter: formatGroupLetter(r.student_group),
          subjectName: r.subject_name,
          subjectCode: r.subject_code,
          facultyName: r.faculty_name,
          students: []
        });
      }
      groupsMap.get(grpKey).students.push({
        reg_no: r.reg_no,
        student_name: r.student_name
      });
    }

    const rosters = Array.from(groupsMap.values());
    const ROWS_PER_PAGE = 25;
    const isDoc = format === 'doc';

    const buildHeaderHtml = () => `
      <div class="letterhead-header">
        <table class="header-table" cellpadding="0" cellspacing="0">
          <tr>
            <td class="logo-left-cell">
              ${cachedCollegeLogoUri ? `<img src="${cachedCollegeLogoUri}" alt="RGMCET Logo" class="logo-img" />` : ''}
            </td>
            <td class="title-center-cell">
              <div class="inst-line-1">RAJEEV GANDHI MEMORIAL</div>
              <div class="inst-line-2">COLLEGE OF ENGINEERING &amp; TECHNOLOGY</div>
              <div class="inst-auto">(AUTONOMOUS)</div>
              <div class="inst-dept">DEPARTMENT OF COMPUTER SCIENCE &amp; ENGINEERING</div>
            </td>
            <td class="logo-right-cell">
              ${cachedCseLogoUri ? `<img src="${cachedCseLogoUri}" alt="CSE Logo" class="logo-img-cse" />` : ''}
            </td>
          </tr>
        </table>
        <div class="header-double-line"></div>
      </div>
    `;

    const buildFooterHtml = (pageNum) => `
      <div class="letterhead-footer">
        <div class="footer-rule"></div>
        <table class="footer-table" cellpadding="0" cellspacing="0">
          <tr>
            <td class="footer-left">RGMCET - CSE</td>
            <td class="footer-center">Page ${pageNum}</td>
            <td class="footer-right"></td>
          </tr>
        </table>
      </div>
    `;

    let pagesHtml = '';
    if (rosters.length === 0) {
      pagesHtml = `
        <div class="a4-page">
          ${buildHeaderHtml()}
          <div class="empty-notice">
            No confirmed student selections found for the selected filters.
          </div>
          ${buildFooterHtml(1)}
        </div>
      `;
    } else {
      let globalPageNum = 1;
      const allPages = [];

      for (const roster of rosters) {
        const yearSemText = formatYearSemRoman(roster.academic_year, roster.semester);
        const totalStudents = roster.students.length;
        for (let start = 0; start < totalStudents; start += ROWS_PER_PAGE) {
          const chunk = roster.students.slice(start, start + ROWS_PER_PAGE);
          const rowsHtml = chunk.map((stu, idx) => `
            <tr>
              <td class="col-sno">${start + idx + 1}.</td>
              <td class="col-roll">${escapeHtml(stu.reg_no)}</td>
              <td class="col-name">${escapeHtml(stu.student_name)}</td>
            </tr>
          `).join('');

          const pageContent = `
            <div class="a4-page">
              ${buildHeaderHtml()}
              <div class="page-body">
                <table class="meta-table" cellpadding="0" cellspacing="0">
                  <tr>
                    <td class="meta-left"><strong>Year &amp; Semester : ${escapeHtml(yearSemText)}</strong></td>
                    <td class="meta-right"><strong>Group : ${escapeHtml(roster.groupLetter)}</strong></td>
                  </tr>
                  <tr>
                    <td class="meta-left"><strong>Subject Name &nbsp;&nbsp;&nbsp;&nbsp;: ${escapeHtml(roster.subjectName)}</strong></td>
                    <td class="meta-right"><strong>Faculty Name : ${escapeHtml(roster.facultyName)}</strong></td>
                  </tr>
                </table>

                <table class="roster-table" cellpadding="0" cellspacing="0">
                  <thead>
                    <tr>
                      <th class="col-sno">S. No</th>
                      <th class="col-roll">Roll No</th>
                      <th class="col-name-head">Student Name</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${rowsHtml}
                  </tbody>
                </table>
              </div>
              ${buildFooterHtml(globalPageNum)}
            </div>
          `;
          allPages.push(pageContent);
          globalPageNum++;
        }
      }

      pagesHtml = allPages.join(isDoc ? '<br clear="all" style="page-break-before:always" />' : '\n');
    }

    const qsParts = [];
    if (academic_year) qsParts.push(`academic_year=${encodeURIComponent(academic_year)}`);
    if (target_group) qsParts.push(`target_group=${encodeURIComponent(target_group)}`);
    if (subject_id) qsParts.push(`subject_id=${encodeURIComponent(subject_id)}`);
    if (faculty_id) qsParts.push(`faculty_id=${encodeURIComponent(faculty_id)}`);
    if (req.query.token) qsParts.push(`token=${encodeURIComponent(req.query.token)}`);
    const docDownloadUrl = `/api/reports/export-faculty-roster?${qsParts.join('&')}&format=doc`;

    const htmlDoc = `<!DOCTYPE html>
<html ${isDoc ? 'xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"' : 'lang="en"'}>
<head>
  <meta charset="UTF-8">
  <title>RGMCET - CSE | Faculty-wise Student Selection Roster</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 10mm 12mm 10mm 12mm;
    }
    * {
      box-sizing: border-box;
    }
    body {
      margin: 0;
      padding: ${isDoc ? '0' : '24px 0 48px 0'};
      background: ${isDoc ? '#ffffff' : '#e2e8f0'};
      font-family: "Times New Roman", Times, serif;
      color: #000000;
    }
    .toolbar-no-print {
      position: sticky;
      top: 0;
      z-index: 100;
      background: #0f172a;
      color: #ffffff;
      padding: 12px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      font-family: system-ui, -apple-system, sans-serif;
      margin-bottom: 20px;
    }
    .toolbar-title {
      font-size: 14px;
      font-weight: 700;
    }
    .toolbar-actions {
      display: flex;
      gap: 10px;
    }
    .btn {
      padding: 8px 16px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      border: none;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .btn-print {
      background: #2563eb;
      color: #ffffff;
    }
    .btn-doc {
      background: #059669;
      color: #ffffff;
    }
    .btn-close {
      background: #334155;
      color: #ffffff;
    }
    .a4-page {
      width: ${isDoc ? '100%' : '210mm'};
      min-height: ${isDoc ? 'auto' : '297mm'};
      margin: ${isDoc ? '0' : '0 auto 24px auto'};
      padding: ${isDoc ? '0' : '12mm 14mm 12mm 14mm'};
      background: #ffffff;
      ${isDoc ? '' : 'box-shadow: 0 8px 24px rgba(15, 23, 42, 0.15);'}
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-after: always;
    }
    .a4-page:last-child {
      page-break-after: auto;
    }
    .letterhead-header {
      width: 100%;
      margin-bottom: 10px;
    }
    .header-table {
      width: 100%;
      border-collapse: collapse;
    }
    .logo-left-cell {
      width: 78px;
      text-align: left;
      vertical-align: middle;
    }
    .logo-right-cell {
      width: 82px;
      text-align: right;
      vertical-align: middle;
    }
    .logo-img {
      width: 68px;
      height: auto;
    }
    .logo-img-cse {
      width: 74px;
      height: auto;
    }
    .title-center-cell {
      text-align: center;
      vertical-align: middle;
      line-height: 1.2;
    }
    .inst-line-1 {
      color: #e60000;
      font-size: 19px;
      font-weight: 700;
      letter-spacing: 0.3px;
    }
    .inst-line-2 {
      color: #e60000;
      font-size: 15px;
      font-weight: 700;
      margin-top: 1px;
    }
    .inst-auto {
      color: #0070c0;
      font-size: 14px;
      font-weight: 700;
      margin-top: 2px;
    }
    .inst-dept {
      color: #008000;
      font-size: 13.5px;
      font-weight: 700;
      margin-top: 2px;
    }
    .header-double-line {
      margin-top: 6px;
      border-top: 2px solid #000000;
      border-bottom: 1px solid #000000;
      height: 4px;
    }
    .page-body {
      flex: 1;
    }
    .meta-table {
      width: 100%;
      border-collapse: collapse;
      margin: 6px 0 12px 0;
      font-size: 13.5px;
    }
    .meta-table td {
      padding: 4px 2px;
      vertical-align: top;
    }
    .meta-left {
      width: 55%;
      text-align: left;
    }
    .meta-right {
      width: 45%;
      text-align: left;
      padding-left: 16px;
    }
    .roster-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
    }
    .roster-table th,
    .roster-table td {
      border: 1px solid #000000;
      padding: 5px 8px;
    }
    .roster-table th {
      font-weight: 700;
      text-align: center;
      background: #ffffff;
    }
    .col-sno {
      width: 68px;
      text-align: center;
    }
    .col-roll {
      width: 165px;
      text-align: left;
    }
    .col-name, .col-name-head {
      text-align: left;
    }
    .col-name-head {
      text-align: center !important;
    }
    .letterhead-footer {
      width: 100%;
      margin-top: 16px;
    }
    .footer-rule {
      border-top: 3px solid #6b1d1d;
      margin-bottom: 5px;
    }
    .footer-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12.5px;
    }
    .footer-left {
      width: 33%;
      text-align: left;
    }
    .footer-center {
      width: 34%;
      text-align: center;
    }
    .footer-right {
      width: 33%;
      text-align: right;
    }
    .empty-notice {
      padding: 48px 20px;
      text-align: center;
      font-size: 15px;
      font-weight: 700;
      color: #475569;
    }
    @media print {
      body {
        background: #ffffff;
        padding: 0;
      }
      .toolbar-no-print {
        display: none !important;
      }
      .a4-page {
        width: 100%;
        min-height: 277mm;
        margin: 0;
        padding: 0;
        box-shadow: none;
      }
    }
  </style>
</head>
<body>
  ${isDoc ? '' : `
    <div class="toolbar-no-print">
      <div class="toolbar-title">
        RGMCET - CSE Official Student Roster (${rosters.length} Faculty List${rosters.length === 1 ? '' : 's'}, ${records.length} Selection${records.length === 1 ? '' : 's'})
      </div>
      <div class="toolbar-actions">
        <button class="btn btn-print" onclick="window.print()">Print / Save as PDF</button>
        <a class="btn btn-doc" href="${docDownloadUrl}">Download Word (.doc)</a>
        <button class="btn btn-close" onclick="window.close()">Close</button>
      </div>
    </div>
  `}
  ${pagesHtml}
</body>
</html>`;

    if (isDoc) {
      const filename = `RGMCET_CSE_Student_Roster_${new Date().toISOString().slice(0, 10)}.doc`;
      res.setHeader('Content-Type', 'application/msword; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      return res.send('\uFEFF' + htmlDoc);
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(htmlDoc);
  } catch (err) {
    console.error('Error generating official faculty roster export:', err);
    res.status(500).send('Export failed: ' + err.message);
  }
});

module.exports = router;
