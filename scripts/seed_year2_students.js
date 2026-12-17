/**
 * RGMCET Admission Numbers - 2nd Year B.Tech CSE (II-II Nominal Rolls)
 * Total: 422 Students
 * Group A (Group 1): 211 Students
 * Group B (Group 2): 211 Students
 * Passwords: Date of Birth (DD-MM-YYYY)
 */

const { db } = require('../src/config/database');
const bcrypt = require('bcryptjs');

const year2StudentsList = [
  { sNo: 1, regNo: '25091A0501', name: 'SHAIK ABDULLA', password: '21-12-2006', section: 'Group 1' },
  { sNo: 2, regNo: '25091A0502', name: 'K ABHILASH', password: '23-02-2007', section: 'Group 1' },
  { sNo: 3, regNo: '25091A0503', name: 'NALLAGONDA ABHILASH', password: '30-09-2007', section: 'Group 1' },
  { sNo: 4, regNo: '25091A0504', name: 'ANKIREDDYPALLI ABHINAY KUMAR REDDY', password: '11-06-2008', section: 'Group 1' },
  { sNo: 5, regNo: '25091A0505', name: 'ULAPU ABHISHEK', password: '06-06-2007', section: 'Group 1' },
  { sNo: 6, regNo: '25091A0506', name: 'PANETI ADITHYA', password: '06-10-2007', section: 'Group 1' },
  { sNo: 7, regNo: '25091A0507', name: 'SYED AFRID', password: '18-06-2009', section: 'Group 1' },
  { sNo: 8, regNo: '25091A0508', name: 'BOGANI AJAI KUMAR', password: '26-10-2007', section: 'Group 1' },
  { sNo: 9, regNo: '25091A0509', name: 'CHINTHAPARTHI AJAY KUMAR', password: '15-07-2007', section: 'Group 1' },
  { sNo: 10, regNo: '25091A0510', name: 'SOORAPUREDDY AJITH KUMAR REDDY', password: '07-06-2007', section: 'Group 1' },
  { sNo: 11, regNo: '25091A0511', name: 'THIMMAPURAM AKASH BABU', password: '10-07-2007', section: 'Group 1' },
  { sNo: 12, regNo: '25091A0512', name: 'AKASH YERUKULA', password: '23-01-2007', section: 'Group 1' },
  { sNo: 13, regNo: '25091A0513', name: 'MARRI AKHIL', password: '06-03-2007', section: 'Group 1' },
  { sNo: 14, regNo: '25091A0514', name: 'MULLA AKHIL', password: '09-05-2005', section: 'Group 1' },
  { sNo: 15, regNo: '25091A0515', name: 'GOLLA AKHILA', password: '09-08-2008', section: 'Group 1' },
  { sNo: 16, regNo: '25091A0516', name: 'NALBAND ALEENA RAMEEN', password: '28-06-2008', section: 'Group 1' },
  { sNo: 17, regNo: '25091A0517', name: 'CHELIMI ALEKHYA', password: '20-09-2008', section: 'Group 1' },
  { sNo: 18, regNo: '25091A0518', name: 'GANGENENI AMRUTHA', password: '04-12-2006', section: 'Group 1' },
  { sNo: 19, regNo: '25091A0519', name: 'RAMAVATH AMRUTHA', password: '16-04-2008', section: 'Group 1' },
  { sNo: 20, regNo: '25091A0520', name: 'VYAPARLA AMRUTHA REDDY', password: '08-03-2007', section: 'Group 1' },
  { sNo: 21, regNo: '25091A0521', name: 'MAMUDDU AMULYA', password: '20-08-2008', section: 'Group 1' },
  { sNo: 22, regNo: '25091A0522', name: 'PALURU ANIL KUMAR', password: '08-08-2007', section: 'Group 1' },
  { sNo: 23, regNo: '25091A0523', name: 'BOJJA ANUSHA', password: '27-03-2008', section: 'Group 1' },
  { sNo: 24, regNo: '25091A0524', name: 'SANDA ANUSHA', password: '27-04-2007', section: 'Group 1' },
  { sNo: 25, regNo: '25091A0525', name: 'BARUGU ARAVIND', password: '24-03-2008', section: 'Group 1' },
  { sNo: 26, regNo: '25091A0526', name: 'LATTAVARAMSURASETTY ARCCHITASREJA', password: '14-08-2007', section: 'Group 1' },
  { sNo: 27, regNo: '25091A0527', name: 'GIRISHALA ARCHANA', password: '15-09-2007', section: 'Group 1' },
  { sNo: 28, regNo: '25091A0528', name: 'SHAIK ARSHIYA', password: '16-03-2007', section: 'Group 1' },
  { sNo: 29, regNo: '25091A0529', name: 'PENUMALA ASHMITHA', password: '03-07-2008', section: 'Group 1' },
  { sNo: 30, regNo: '25091A0530', name: 'CHAKALI ASMITHA', password: '12-08-2008', section: 'Group 1' },
  { sNo: 31, regNo: '25091A0531', name: 'TALARI ASWINI', password: '08-06-2008', section: 'Group 1' },
  { sNo: 32, regNo: '25091A0532', name: 'VELPULA ASWINI', password: '24-04-2008', section: 'Group 1' },
  { sNo: 33, regNo: '25091A0533', name: 'SHAIK AYUB BASHA', password: '13-04-2006', section: 'Group 1' },
  { sNo: 34, regNo: '25091A0534', name: 'SHAIK BABA AMRUDDIN', password: '15-11-2006', section: 'Group 1' },
  { sNo: 35, regNo: '25091A0535', name: 'MUSOLLA BABU', password: '09-03-2006', section: 'Group 1' },
  { sNo: 36, regNo: '25091A0536', name: 'BOJJAPPAGARI BALACHANDRA', password: '15-07-2008', section: 'Group 1' },
  { sNo: 37, regNo: '25091A0537', name: 'TUPAKULA BHANU TEJA', password: '27-07-2007', section: 'Group 1' },
  { sNo: 38, regNo: '25091A0538', name: 'NEELAPALA BHANUPRAKASH', password: '10-07-2007', section: 'Group 1' },
  { sNo: 39, regNo: '25091A0539', name: 'MUDIRAJU BHANUTEJA', password: '21-09-2007', section: 'Group 1' },
  { sNo: 40, regNo: '25091A0540', name: 'BODEDDULA BHARATH KUMAR REDDY', password: '28-07-2007', section: 'Group 1' },
  { sNo: 41, regNo: '25091A0541', name: 'GOPI BHARGAVI', password: '10-03-2008', section: 'Group 1' },
  { sNo: 42, regNo: '25091A0542', name: 'PITTALA BHARGAVI', password: '24-08-2007', section: 'Group 1' },
  { sNo: 43, regNo: '25091A0543', name: 'MANTHRIGARU BHAVANA', password: '28-12-2006', section: 'Group 1' },
  { sNo: 44, regNo: '25091A0544', name: 'RAMI REDDY BHAVYA SREE', password: '15-11-2007', section: 'Group 1' },
  { sNo: 45, regNo: '25091A0545', name: 'BADA BHUVANAKRUTHI', password: '12-07-2007', section: 'Group 1' },
  { sNo: 46, regNo: '25091A0546', name: 'PATIL CHANDANA', password: '25-10-2007', section: 'Group 1' },
  { sNo: 47, regNo: '25091A0547', name: 'KOPPERA CHANDRA SEKHAR', password: '31-01-2008', section: 'Group 1' },
  { sNo: 48, regNo: '25091A0548', name: 'PUJARI CHANDU', password: '24-05-2007', section: 'Group 1' },
  { sNo: 49, regNo: '25091A0549', name: 'MANDADI CHARAN KUMAR REDDY', password: '11-06-2007', section: 'Group 1' },
  { sNo: 50, regNo: '25091A0550', name: 'POTHUBOIENA CHARANYYA', password: '31-07-2007', section: 'Group 1' },
  { sNo: 51, regNo: '25091A0551', name: 'KARAPAKULA CHARISHMA', password: '19-02-2008', section: 'Group 1' },
  { sNo: 52, regNo: '25091A0552', name: 'GANGARAPU CHENNA SAI DEEKSHITHA', password: '17-07-2008', section: 'Group 1' },
  { sNo: 53, regNo: '25091A0553', name: 'GAJJALA DATTA SAI', password: '04-04-2008', section: 'Group 1' },
  { sNo: 54, regNo: '25091A0554', name: 'CHANDRA DEEKSHITH SAI', password: '14-11-2007', section: 'Group 1' },
  { sNo: 55, regNo: '25091A0555', name: 'CHIPPAGIRI DEEKSHITHA', password: '02-08-2007', section: 'Group 1' },
  { sNo: 56, regNo: '25091A0556', name: 'YADALAM DEEKSHITHA', password: '24-10-2007', section: 'Group 1' },
  { sNo: 57, regNo: '25091A0557', name: 'LINGALA DEEPAK', password: '12-07-2008', section: 'Group 1' },
  { sNo: 58, regNo: '25091A0558', name: 'AKULA DEEPIKA', password: '30-05-2008', section: 'Group 1' },
  { sNo: 59, regNo: '25091A0559', name: 'JUTURU DEEPIKA', password: '28-05-2007', section: 'Group 1' },
  { sNo: 60, regNo: '25091A0560', name: 'GULLADURTHI DEVA NANDINI', password: '31-08-2007', section: 'Group 1' },
  { sNo: 61, regNo: '25091A0561', name: 'KURUVA DEVENDRA', password: '27-09-2007', section: 'Group 1' },
  { sNo: 62, regNo: '25091A0562', name: 'YADIKI DHEDEEPYA', password: '13-05-2007', section: 'Group 1' },
  { sNo: 63, regNo: '25091A0563', name: 'PILLI DINAKAR', password: '23-11-2007', section: 'Group 1' },
  { sNo: 64, regNo: '25091A0564', name: 'BANDI DINESH REDDY', password: '05-09-2007', section: 'Group 1' },
  { sNo: 65, regNo: '25091A0566', name: 'PALISETTY DIVYA SREE', password: '14-01-2008', section: 'Group 1' },
  { sNo: 66, regNo: '25091A0567', name: 'VALLAPU REDDY DIVYA SRI', password: '12-06-2008', section: 'Group 1' },
  { sNo: 67, regNo: '25091A0568', name: 'NAGARI DORABABU', password: '23-11-2007', section: 'Group 1' },
  { sNo: 68, regNo: '25091A0569', name: 'GORANTLA DURGA PRASAD', password: '08-03-2008', section: 'Group 1' },
  { sNo: 69, regNo: '25091A0570', name: 'VELUGOTY EPHRATHA WESLY', password: '17-10-2009', section: 'Group 1' },
  { sNo: 70, regNo: '25091A0571', name: 'KURUVA ESHA', password: '02-06-2008', section: 'Group 1' },
  { sNo: 71, regNo: '25091A0572', name: 'PINJARI FAREED', password: '16-05-2008', section: 'Group 1' },
  { sNo: 72, regNo: '25091A0573', name: 'SHAIK FARHEEN', password: '30-08-2008', section: 'Group 1' },
  { sNo: 73, regNo: '25091A0574', name: 'JAGGALLAGARI GANESH', password: '06-07-2008', section: 'Group 1' },
  { sNo: 74, regNo: '25091A0575', name: 'DESHIREDDY GANESH KUMAR REDDY', password: '24-02-2007', section: 'Group 1' },
  { sNo: 75, regNo: '25091A0576', name: 'VELPULA GANGA KOWSHIK KUMAR', password: '09-08-2007', section: 'Group 1' },
  { sNo: 76, regNo: '25091A0577', name: 'ANKE GAYATHRI', password: '02-05-2007', section: 'Group 1' },
  { sNo: 77, regNo: '25091A0578', name: 'BATTALA GAYATHRI', password: '05-03-2008', section: 'Group 1' },
  { sNo: 78, regNo: '25091A0579', name: 'GOLLA GEETHANJALI', password: '13-04-2007', section: 'Group 1' },
  { sNo: 79, regNo: '25091A0580', name: 'RAMISETTY GEETHANJALI', password: '04-12-2008', section: 'Group 1' },
  { sNo: 80, regNo: '25091A0581', name: 'METTUPALLI GIRISHA', password: '19-06-2008', section: 'Group 1' },
  { sNo: 81, regNo: '25091A0582', name: 'DASARI GNANA SAI CHARAN', password: '03-10-2007', section: 'Group 1' },
  { sNo: 82, regNo: '25091A0583', name: 'UPPARI GOUTHAM', password: '29-09-2007', section: 'Group 1' },
  { sNo: 83, regNo: '25091A0584', name: 'KOTHAPALLE GOWTHAM GAMBHEER', password: '20-07-2008', section: 'Group 1' },
  { sNo: 84, regNo: '25091A0585', name: 'NAGALLA GOWTHAMI', password: '13-07-2007', section: 'Group 1' },
  { sNo: 85, regNo: '25091A0586', name: 'LOMADA GREESHMANTH KUMAR REDDY', password: '31-10-2007', section: 'Group 1' },
  { sNo: 86, regNo: '25091A0587', name: 'BADVEL GURU PALLAVI', password: '26-01-2008', section: 'Group 1' },
  { sNo: 87, regNo: '25091A0588', name: 'DASARI GURUHEMA', password: '11-08-2007', section: 'Group 1' },
  { sNo: 88, regNo: '25091A0589', name: 'TALARI GURULAHARI', password: '13-07-2008', section: 'Group 1' },
  { sNo: 89, regNo: '25091A0590', name: 'SAYYED HABEEBA', password: '01-05-2006', section: 'Group 1' },
  { sNo: 90, regNo: '25091A0591', name: 'VALAMPATI HARI KRISHNA', password: '13-11-2007', section: 'Group 1' },
  { sNo: 91, regNo: '25091A0592', name: 'KURUBA HARI KUMAR', password: '04-06-2007', section: 'Group 1' },
  { sNo: 92, regNo: '25091A0593', name: 'SAGADONA HARI NANDINI', password: '07-12-2006', section: 'Group 1' },
  { sNo: 93, regNo: '25091A0594', name: 'G HARISH', password: '16-07-2006', section: 'Group 1' },
  { sNo: 94, regNo: '25091A0595', name: 'RAJULA HARISH', password: '28-06-2008', section: 'Group 1' },
  { sNo: 95, regNo: '25091A0596', name: 'SYED RAJAMMAGARI HARSHAD BABU', password: '28-08-2008', section: 'Group 1' },
  { sNo: 96, regNo: '25091A0597', name: 'DARSHANABOYINA HARSHAVARDHAN BABU', password: '16-01-2007', section: 'Group 1' },
  { sNo: 97, regNo: '25091A0598', name: 'CHUKKALURU HARSHAVARDHAN', password: '22-08-2008', section: 'Group 1' },
  { sNo: 98, regNo: '25091A0599', name: 'MARRI HASINI', password: '02-04-2008', section: 'Group 1' },
  { sNo: 99, regNo: '25091A05A0', name: 'SIDDAMREDDY HEMANTH KUMAR REDDY', password: '15-07-2007', section: 'Group 1' },
  { sNo: 100, regNo: '25091A05A1', name: 'MALLU HEMANTH REDDY', password: '25-12-2007', section: 'Group 1' },
  { sNo: 101, regNo: '25091A05A2', name: 'J HIRANYA', password: '17-07-2007', section: 'Group 1' },
  { sNo: 102, regNo: '25091A05A3', name: 'BOMMINENI INDU', password: '24-03-2007', section: 'Group 1' },
  { sNo: 103, regNo: '25091A05A4', name: 'P IRFAN FARHAD KHAN', password: '17-06-2007', section: 'Group 1' },
  { sNo: 104, regNo: '25091A05A5', name: 'PINJARI IRFANA', password: '20-12-2007', section: 'Group 1' },
  { sNo: 105, regNo: '25091A05A6', name: 'SITHAKA JAGAN MOHAN ROYAL', password: '01-04-2007', section: 'Group 1' },
  { sNo: 106, regNo: '25091A05A7', name: 'CHAVITI HANUMAPPA GARI JAHNAVI', password: '12-04-2007', section: 'Group 1' },
  { sNo: 107, regNo: '25091A05A8', name: 'CHITLURU JANARDHAN', password: '18-06-2008', section: 'Group 1' },
  { sNo: 108, regNo: '25091A05A9', name: 'DUDEKULA JANI BASHA', password: '06-12-2006', section: 'Group 1' },
  { sNo: 109, regNo: '25091A05AA', name: 'SANGA JASHNAVI', password: '09-01-2008', section: 'Group 1' },
  { sNo: 110, regNo: '25091A05AB', name: 'GOLLA JASHWANTH', password: '11-02-2008', section: 'Group 1' },
  { sNo: 111, regNo: '25091A05AC', name: 'MANDLA JASWANTH', password: '29-04-2008', section: 'Group 1' },
  { sNo: 112, regNo: '25091A05AD', name: 'GANDURI JASWANTH REDDY', password: '14-01-2007', section: 'Group 1' },
  { sNo: 113, regNo: '25091A05AE', name: 'BUDAGAVI MATAM JAYA SRI', password: '05-02-2008', section: 'Group 1' },
  { sNo: 114, regNo: '25091A05AF', name: 'NANDIPATI JAYAVARDHAN', password: '01-05-2005', section: 'Group 1' },
  { sNo: 115, regNo: '25091A05AG', name: 'MITAI JEELAN BABA', password: '28-08-2007', section: 'Group 1' },
  { sNo: 116, regNo: '25091A05AH', name: 'P JEEVAN', password: '22-09-2007', section: 'Group 1' },
  { sNo: 117, regNo: '25091A05AJ', name: 'AKULA JEEVAN PRAKASH', password: '24-05-2008', section: 'Group 1' },
  { sNo: 118, regNo: '25091A05AK', name: 'SANA JESIKA', password: '12-04-2007', section: 'Group 1' },
  { sNo: 119, regNo: '25091A05AM', name: 'SANA JETENDRA', password: '12-04-2007', section: 'Group 1' },
  { sNo: 120, regNo: '25091A05AN', name: 'SHAIK JILANI', password: '10-06-2008', section: 'Group 1' },
  { sNo: 121, regNo: '25091A05AP', name: 'MALI PATIL JITENDRA GOUD', password: '21-10-2007', section: 'Group 1' },
  { sNo: 122, regNo: '25091A05AQ', name: 'SHAIK JUBER', password: '04-11-2006', section: 'Group 1' },
  { sNo: 123, regNo: '25091A05AR', name: 'NALLABOLU JYOSHNA', password: '19-07-2008', section: 'Group 1' },
  { sNo: 124, regNo: '25091A05AS', name: 'CHITTIREDDY JYOTHI KEERTHANA', password: '27-08-2007', section: 'Group 1' },
  { sNo: 125, regNo: '25091A05AT', name: 'NANDIVARGAM JYOTHIRMAYEE', password: '25-11-2009', section: 'Group 1' },
  { sNo: 126, regNo: '25091A05AU', name: 'TAKKALA PALLI KALPANA', password: '10-08-2008', section: 'Group 1' },
  { sNo: 127, regNo: '25091A05AV', name: 'SYED KARIMULLA', password: '15-03-2007', section: 'Group 1' },
  { sNo: 128, regNo: '25091A05AW', name: 'MOOD KARTHEEK NAIK', password: '21-06-2008', section: 'Group 1' },
  { sNo: 129, regNo: '25091A05AX', name: 'RAMPALLI KARTHIK RAJU', password: '08-06-2008', section: 'Group 1' },
  { sNo: 130, regNo: '25091A05AY', name: 'GOGULA KAVYA SREE', password: '17-02-2007', section: 'Group 1' },
  { sNo: 131, regNo: '25091A05B0', name: 'CHAGALETI KEERTHANA', password: '29-01-2008', section: 'Group 1' },
  { sNo: 132, regNo: '25091A05B1', name: 'OBUL REDDY KEERTHANA REDDY', password: '15-03-2008', section: 'Group 1' },
  { sNo: 133, regNo: '25091A05B2', name: 'MADDIKERA KEERTHI PRIYA', password: '05-09-2007', section: 'Group 1' },
  { sNo: 134, regNo: '25091A05B3', name: 'DUDEKULA KHADARVALI', password: '17-02-2008', section: 'Group 1' },
  { sNo: 135, regNo: '25091A05B4', name: 'MODAPURI KIRAN', password: '04-01-2006', section: 'Group 1' },
  { sNo: 136, regNo: '25091A05B5', name: 'GOLLA KISHAN KUMAR', password: '05-09-2007', section: 'Group 1' },
  { sNo: 137, regNo: '25091A05B6', name: 'CHILEKAMPALLI KONDA REDDY', password: '01-01-2007', section: 'Group 1' },
  { sNo: 138, regNo: '25091A05B7', name: 'KOLLIPARA KOUSHIK', password: '16-03-2008', section: 'Group 1' },
  { sNo: 139, regNo: '25091A05B8', name: 'REPALLE KUMAR', password: '03-07-2008', section: 'Group 1' },
  { sNo: 140, regNo: '25091A05B9', name: 'MUDE KUSIMI BAI', password: '17-02-2008', section: 'Group 1' },
  { sNo: 141, regNo: '25091A05BA', name: 'SAKE LAKSHMI PRASANNA', password: '28-09-2008', section: 'Group 1' },
  { sNo: 142, regNo: '25091A05BC', name: 'INTI LATHA', password: '10-06-2008', section: 'Group 1' },
  { sNo: 143, regNo: '25091A05BD', name: 'GANGULA LIKHITH REDDY', password: '13-02-2008', section: 'Group 1' },
  { sNo: 144, regNo: '25091A05BE', name: 'GAJULAPALLI LIKHITHA', password: '03-12-2006', section: 'Group 1' },
  { sNo: 145, regNo: '25091A05BF', name: 'MARATI LIKHITHA', password: '02-01-2008', section: 'Group 1' },
  { sNo: 146, regNo: '25091A05BG', name: 'RAYASAM LOKESH', password: '22-03-2008', section: 'Group 1' },
  { sNo: 147, regNo: '25091A05BH', name: 'MACHUPALLI MADHAN', password: '14-11-2007', section: 'Group 1' },
  { sNo: 148, regNo: '25091A05BJ', name: 'PALLAPU MAHA LAKSHMI', password: '24-10-2008', section: 'Group 1' },
  { sNo: 149, regNo: '25091A05BK', name: 'GAGGUTURU MAHAMMAD', password: '01-01-2007', section: 'Group 1' },
  { sNo: 150, regNo: '25091A05BM', name: 'SHAIK MAHAMMAD HAROON', password: '09-06-2008', section: 'Group 1' },
  { sNo: 151, regNo: '25091A05BN', name: 'SHAIK MAHAMMAD HUZUR', password: '26-11-2006', section: 'Group 1' },
  { sNo: 152, regNo: '25091A05BP', name: 'SHAIK MAHAMMAD JAKEER', password: '15-09-2006', section: 'Group 1' },
  { sNo: 153, regNo: '25091A05BQ', name: 'SHAIK MAHAMMAD SAMEER', password: '06-12-2007', section: 'Group 1' },
  { sNo: 154, regNo: '25091A05BR', name: 'KALAGOTLA MAHAMMAD VASIF', password: '06-09-2007', section: 'Group 1' },
  { sNo: 155, regNo: '25091A05BS', name: 'ATCHUKATLA MAHAMMAD YOUNUS', password: '06-05-2006', section: 'Group 1' },
  { sNo: 156, regNo: '25091A05BT', name: 'ANTHONY MAHEETH', password: '12-05-2008', section: 'Group 1' },
  { sNo: 157, regNo: '25091A05BU', name: 'PAPPURATHI MANASA', password: '15-07-2008', section: 'Group 1' },
  { sNo: 158, regNo: '25091A05BV', name: 'BAALAGAANI MANEESHA', password: '10-05-2008', section: 'Group 1' },
  { sNo: 159, regNo: '25091A05BW', name: 'CHILAKAM MANEESHA', password: '01-12-2007', section: 'Group 1' },
  { sNo: 160, regNo: '25091A05BX', name: 'SENAGALA KURUBA MANEESHA', password: '14-08-2007', section: 'Group 1' },
  { sNo: 161, regNo: '25091A05BY', name: 'BATCHU MANI DEEPIKA', password: '18-07-2007', section: 'Group 1' },
  { sNo: 162, regNo: '25091A05C0', name: 'PALLE MANI PUJITHA', password: '13-12-2006', section: 'Group 1' },
  { sNo: 163, regNo: '25091A05C1', name: 'VADLA MANI SHANKAR', password: '12-05-2008', section: 'Group 1' },
  { sNo: 164, regNo: '25091A05C2', name: 'PERLA MANJUNADHA REDDY', password: '10-08-2007', section: 'Group 1' },
  { sNo: 165, regNo: '25091A05C3', name: 'YERASI MANJUNATH REDDY', password: '29-10-2007', section: 'Group 1' },
  { sNo: 166, regNo: '25091A05C4', name: 'PULLAGURAVALLA MANOOSHA', password: '30-03-2007', section: 'Group 1' },
  { sNo: 167, regNo: '25091A05C6', name: 'YENUMULA MANUSRI', password: '15-08-2007', section: 'Group 1' },
  { sNo: 168, regNo: '25091A05C7', name: 'POST MISBHA TARANNUM', password: '27-03-2008', section: 'Group 1' },
  { sNo: 169, regNo: '25091A05C8', name: 'MODEM PAKKIRIGALLA DARSHAN KUMAR', password: '19-04-2006', section: 'Group 1' },
  { sNo: 170, regNo: '25091A05C9', name: 'SHAIK MOHAMMAD FAHAD', password: '21-03-2008', section: 'Group 1' },
  { sNo: 171, regNo: '25091A05CA', name: 'NETHIBOTTU MOHAMMAD KHALID', password: '10-12-2007', section: 'Group 1' },
  { sNo: 172, regNo: '25091A05CC', name: 'SHAIK MOHAMMED IMTIYAZ', password: '22-04-2008', section: 'Group 1' },
  { sNo: 173, regNo: '25091A05CD', name: 'SHAIK MOHAMMED REHAN', password: '15-06-2008', section: 'Group 1' },
  { sNo: 174, regNo: '25091A05CE', name: 'PATHAN MOHAMMED RIHAN KHAN', password: '13-08-2007', section: 'Group 1' },
  { sNo: 175, regNo: '25091A05CF', name: 'SHAIK MOHAMMED SOHAIF BASHA', password: '18-04-2007', section: 'Group 1' },
  { sNo: 176, regNo: '25091A05CG', name: 'MANGALI MOHAN KRISHNA', password: '21-04-2009', section: 'Group 1' },
  { sNo: 177, regNo: '25091A05CH', name: 'SEELLA MOKSHITH SAI KUMAR REDDY', password: '31-03-2007', section: 'Group 1' },
  { sNo: 178, regNo: '25091A05CJ', name: 'KURUMU MOKSHITH SHIVA', password: '21-06-2007', section: 'Group 1' },
  { sNo: 179, regNo: '25091A05CK', name: 'PUTHA MOUNI', password: '25-01-2008', section: 'Group 1' },
  { sNo: 180, regNo: '25091A05CM', name: 'GURRAM MOUNIKA', password: '13-08-2007', section: 'Group 1' },
  { sNo: 181, regNo: '25091A05CN', name: 'LAMBU MOUNIKA', password: '11-04-2008', section: 'Group 1' },
  { sNo: 182, regNo: '25091A05CP', name: 'BONGU MUBINA BEE', password: '01-01-2007', section: 'Group 1' },
  { sNo: 183, regNo: '25091A05CQ', name: 'MULINTI MURALIDHAR REDDY', password: '14-09-2007', section: 'Group 1' },
  { sNo: 184, regNo: '25091A05CR', name: 'KATHI NAGA AKHILA', password: '03-06-2007', section: 'Group 1' },
  { sNo: 185, regNo: '25091A05CS', name: 'MADASI KURUVA NAGA CHARATH', password: '18-07-2007', section: 'Group 1' },
  { sNo: 186, regNo: '25091A05CT', name: 'BAREDDY NAGA PRIYA', password: '25-11-2007', section: 'Group 2' },
  { sNo: 187, regNo: '25091A05CU', name: 'MALLU NAGA SAI VENNELA', password: '28-07-2008', section: 'Group 2' },
  { sNo: 188, regNo: '25091A05CV', name: 'PULLIRUPU NAGA SIVA KARTHIK', password: '17-07-2007', section: 'Group 2' },
  { sNo: 189, regNo: '25091A05CW', name: 'MIDDE NAGA YASHWANTH SAI', password: '14-05-2006', section: 'Group 2' },
  { sNo: 190, regNo: '25091A05CX', name: 'MALAPATI NAGABABU', password: '25-06-2008', section: 'Group 2' },
  { sNo: 191, regNo: '25091A05CY', name: 'SINGIREDDY NAGAKARTHIKEYA REDDY', password: '26-02-2007', section: 'Group 2' },
  { sNo: 192, regNo: '25091A05D0', name: 'PAGIDALA NAJIYA', password: '24-07-2008', section: 'Group 2' },
  { sNo: 193, regNo: '25091A05D1', name: 'KANASANI NANDA KUMAR REDDY', password: '14-01-2007', section: 'Group 2' },
  { sNo: 194, regNo: '25091A05D2', name: 'ATTEKANTI NANDAKISHORE', password: '04-06-2008', section: 'Group 2' },
  { sNo: 195, regNo: '25091A05D3', name: 'MAMILLAPALLI NANDAVARDHAN', password: '25-02-2007', section: 'Group 2' },
  { sNo: 196, regNo: '25091A05D4', name: 'MADDIKERI NANDINI', password: '05-01-2008', section: 'Group 2' },
  { sNo: 197, regNo: '25091A05D5', name: 'SINGARAJUPALLE NANDINI', password: '07-08-2008', section: 'Group 2' },
  { sNo: 198, regNo: '25091A05D6', name: 'SOMALA NANDINI', password: '23-09-2007', section: 'Group 2' },
  { sNo: 199, regNo: '25091A05D7', name: 'THOKALA NARASIMHUDU', password: '18-02-2008', section: 'Group 2' },
  { sNo: 200, regNo: '25091A05D8', name: 'JAGATI NARENDRA', password: '27-08-2007', section: 'Group 2' },
  { sNo: 201, regNo: '25091A05D9', name: 'DESANI NARESH', password: '01-06-2008', section: 'Group 2' },
  { sNo: 202, regNo: '25091A05DA', name: 'KONDA NAVAMANI RUPA', password: '04-06-2008', section: 'Group 2' },
  { sNo: 203, regNo: '25091A05DB', name: 'NIMMAKAYALA NAVANEESWAR REDDY', password: '25-07-2007', section: 'Group 2' },
  { sNo: 204, regNo: '25091A05DC', name: 'K NAVANEETHA', password: '03-08-2006', section: 'Group 2' },
  { sNo: 205, regNo: '25091A05DD', name: 'NANUBALA NAVYA', password: '01-01-2008', section: 'Group 2' },
  { sNo: 206, regNo: '25091A05DE', name: 'DODDA THAMMANNAGARI NAVYA SREE', password: '10-01-2007', section: 'Group 2' },
  { sNo: 207, regNo: '25091A05DF', name: 'PITTU NAVYA SRI', password: '17-09-2007', section: 'Group 2' },
  { sNo: 208, regNo: '25091A05DG', name: 'AVULA NEERAJA', password: '08-12-2007', section: 'Group 2' },
  { sNo: 209, regNo: '25091A05DH', name: 'CHARUKONDA NEERAJA', password: '06-09-2008', section: 'Group 2' },
  { sNo: 210, regNo: '25091A05DJ', name: 'C NEETHU', password: '20-05-2008', section: 'Group 2' },
  { sNo: 211, regNo: '25091A05DK', name: 'KOMMAROLU NIKHILA', password: '06-01-2008', section: 'Group 2' },
  { sNo: 212, regNo: '25091A05DM', name: 'MEENUGA NIRMALA', password: '20-05-2008', section: 'Group 2' },
  { sNo: 213, regNo: '25091A05DN', name: 'SHAIK NOORUL BASHA', password: '01-05-2007', section: 'Group 2' },
  { sNo: 214, regNo: '25091A05DP', name: 'SAKE PADMAJA', password: '06-05-2007', section: 'Group 2' },
  { sNo: 215, regNo: '25091A05DQ', name: 'SAKE PALLAVI', password: '04-03-2008', section: 'Group 2' },
  { sNo: 216, regNo: '25091A05DR', name: 'M PARVEZ ALAM', password: '05-08-2008', section: 'Group 2' },
  { sNo: 217, regNo: '25091A05DS', name: 'YANAMALA PAVAN KUMAR REDDY', password: '04-12-2007', section: 'Group 2' },
  { sNo: 218, regNo: '25091A05DT', name: 'POLA PAVITRA', password: '05-03-2007', section: 'Group 2' },
  { sNo: 219, regNo: '25091A05DU', name: 'MANENI POOJITHA', password: '16-05-2008', section: 'Group 2' },
  { sNo: 220, regNo: '25091A05DV', name: 'POTTAKARLA POOJITHA', password: '20-06-2007', section: 'Group 2' },
  { sNo: 221, regNo: '25091A05DW', name: 'SUNKU POORNA SAI ADARSH', password: '06-11-2007', section: 'Group 2' },
  { sNo: 222, regNo: '25091A05DX', name: 'BADIGE PRADEEP', password: '16-10-2007', section: 'Group 2' },
  { sNo: 223, regNo: '25091A05DY', name: 'AJJE PRANAY', password: '13-09-2006', section: 'Group 2' },
  { sNo: 224, regNo: '25091A05E0', name: 'YENUMULAPALLI PRANEETHA', password: '28-11-2006', section: 'Group 2' },
  { sNo: 225, regNo: '25091A05E1', name: 'GALANKI PRASANNA KUMAR', password: '14-06-2008', section: 'Group 2' },
  { sNo: 226, regNo: '25091A05E2', name: 'GADDA PRASHANTH KUMAR', password: '16-07-2004', section: 'Group 2' },
  { sNo: 227, regNo: '25091A05E3', name: 'DADITHOTA PREMANVITHA', password: '01-08-2008', section: 'Group 2' },
  { sNo: 228, regNo: '25091A05E4', name: 'SAPPOGU PREMKUMAR', password: '05-03-2008', section: 'Group 2' },
  { sNo: 229, regNo: '25091A05E5', name: 'BOMMINENI PUJA SREE', password: '15-07-2008', section: 'Group 2' },
  { sNo: 230, regNo: '25091A05E6', name: 'KOTAPATI PUJITHA', password: '10-06-2008', section: 'Group 2' },
  { sNo: 231, regNo: '25091A05E7', name: 'MALLIREDDY PUJITHA', password: '28-04-2007', section: 'Group 2' },
  { sNo: 232, regNo: '25091A05E8', name: 'PADIGI PUJITHA REDDY', password: '07-02-2007', section: 'Group 2' },
  { sNo: 233, regNo: '25091A05E9', name: 'PERUMALLA RADHIKA', password: '01-01-2007', section: 'Group 2' },
  { sNo: 234, regNo: '25091A05EA', name: 'CHALLAM RAGHAVENDRA', password: '12-05-2007', section: 'Group 2' },
  { sNo: 235, regNo: '25091A05EB', name: 'MODA RAGHUNATHA RAO', password: '30-12-2007', section: 'Group 2' },
  { sNo: 236, regNo: '25091A05EC', name: 'TANGUTURU RAHAMAN', password: '25-10-2006', section: 'Group 2' },
  { sNo: 237, regNo: '25091A05ED', name: 'GUDURU RAHIM BABU', password: '26-09-2007', section: 'Group 2' },
  { sNo: 238, regNo: '25091A05EE', name: 'SAGALA RAHITHYA LAKSHMI', password: '05-12-2007', section: 'Group 2' },
  { sNo: 239, regNo: '25091A05EF', name: 'GINKALA RAJ KUMAR', password: '24-01-2008', section: 'Group 2' },
  { sNo: 240, regNo: '25091A05EG', name: 'LAKKIREDDY RAJANI', password: '12-10-2007', section: 'Group 2' },
  { sNo: 241, regNo: '25091A05EH', name: 'BODAGALA RAJESH', password: '02-05-2007', section: 'Group 2' },
  { sNo: 242, regNo: '25091A05EJ', name: 'GOULA RAJESH', password: '01-01-2008', section: 'Group 2' },
  { sNo: 243, regNo: '25091A05EK', name: 'BAIRI RAKESH', password: '20-04-2008', section: 'Group 2' },
  { sNo: 244, regNo: '25091A05EM', name: 'GALI RAKSHITHA', password: '29-01-2008', section: 'Group 2' },
  { sNo: 245, regNo: '25091A05EN', name: 'KURUVA RAVI TEJA', password: '20-04-2008', section: 'Group 2' },
  { sNo: 246, regNo: '25091A05EP', name: 'SANEPALLI REDDYKUMARI', password: '02-07-2008', section: 'Group 2' },
  { sNo: 247, regNo: '25091A05EQ', name: 'YERRAGUNTLA RENUKA', password: '01-01-2007', section: 'Group 2' },
  { sNo: 248, regNo: '25091A05ER', name: 'THADIMARRI REVATHI', password: '06-12-2007', section: 'Group 2' },
  { sNo: 249, regNo: '25091A05ES', name: 'DUDEKULA RISHALINI', password: '05-04-2008', section: 'Group 2' },
  { sNo: 250, regNo: '25091A05ET', name: 'NAGARURI RISHITHA', password: '18-05-2007', section: 'Group 2' },
  { sNo: 251, regNo: '25091A05EU', name: 'CHAPATI RUCHITHA', password: '13-06-2008', section: 'Group 2' },
  { sNo: 252, regNo: '25091A05EV', name: 'CHINNAPOLU SAHITHI', password: '18-11-2007', section: 'Group 2' },
  { sNo: 253, regNo: '25091A05EW', name: 'DUDEKULA SAHITHI', password: '21-03-2008', section: 'Group 2' },
  { sNo: 254, regNo: '25091A05EX', name: 'PERAM SAHITHI', password: '18-11-2007', section: 'Group 2' },
  { sNo: 255, regNo: '25091A05EY', name: 'BIJJAM SAI CHARITHA', password: '22-06-2007', section: 'Group 2' },
  { sNo: 256, regNo: '25091A05F0', name: 'IRIKIREDDY SAI', password: '24-03-2007', section: 'Group 2' },
  { sNo: 257, regNo: '25091A05F1', name: 'ADIVAPPAGARI SAI KRISHNA', password: '13-09-2007', section: 'Group 2' },
  { sNo: 258, regNo: '25091A05F2', name: 'KRISHNAMANNAGARI SAI KRUTHIKA', password: '30-10-2007', section: 'Group 2' },
  { sNo: 259, regNo: '25091A05F3', name: 'BASIREDDY SAI KUMAR REDDY', password: '14-07-2008', section: 'Group 2' },
  { sNo: 260, regNo: '25091A05F4', name: 'V SAI PRIYA', password: '20-04-2008', section: 'Group 2' },
  { sNo: 261, regNo: '25091A05F5', name: 'YEGISETTY SAI SAMITH', password: '25-12-2006', section: 'Group 2' },
  { sNo: 262, regNo: '25091A05F6', name: 'GANNE SAI SHANKAR REDDY', password: '01-12-2006', section: 'Group 2' },
  { sNo: 263, regNo: '25091A05F7', name: 'VANAM SAI SHIREESHA', password: '01-05-2008', section: 'Group 2' },
  { sNo: 264, regNo: '25091A05F8', name: 'GUDALA SAI SRUTHIKA', password: '27-09-2007', section: 'Group 2' },
  { sNo: 265, regNo: '25091A05F9', name: 'NAGELLA SAI TEJASWINI', password: '16-08-2008', section: 'Group 2' },
  { sNo: 266, regNo: '25091A05FA', name: 'GINKALA SAI VARSHITHA', password: '13-01-2008', section: 'Group 2' },
  { sNo: 267, regNo: '25091A05FB', name: 'KAMALAPURI SAI VENKATA TEJA', password: '18-11-2007', section: 'Group 2' },
  { sNo: 268, regNo: '25091A05FC', name: 'RAACHAMADUGU SAINATH', password: '04-11-2007', section: 'Group 2' },
  { sNo: 269, regNo: '25091A05FD', name: 'CHAKALI SAIRAM', password: '04-10-2007', section: 'Group 2' },
  { sNo: 270, regNo: '25091A05FE', name: 'MOMIN SAMEER HUSSAIN', password: '01-10-2007', section: 'Group 2' },
  { sNo: 271, regNo: '25091A05FF', name: 'DUDEKULA SAMEERA', password: '11-05-2005', section: 'Group 2' },
  { sNo: 272, regNo: '25091A05FG', name: 'EDURI SAMUEL BABU', password: '27-03-2007', section: 'Group 2' },
  { sNo: 273, regNo: '25091A05FH', name: 'SHAIK SANIYA', password: '04-01-2007', section: 'Group 2' },
  { sNo: 274, regNo: '25091A05FJ', name: 'PADIGERI SANJAY', password: '12-05-2007', section: 'Group 2' },
  { sNo: 275, regNo: '25091A05FK', name: 'SANJEEVA NAIK GARI MOTHILAL NAIK', password: '12-12-2007', section: 'Group 2' },
  { sNo: 276, regNo: '25091A05FM', name: 'SREEDHARLA SANTHI SWAROOPARANI', password: '15-03-2008', section: 'Group 2' },
  { sNo: 277, regNo: '25091A05FN', name: 'SATRY SANTHOSH', password: '03-09-2007', section: 'Group 2' },
  { sNo: 278, regNo: '25091A05FP', name: 'SAKE SATHWIKA', password: '11-08-2008', section: 'Group 2' },
  { sNo: 279, regNo: '25091A05FQ', name: 'PATAN SAZID', password: '12-06-2007', section: 'Group 2' },
  { sNo: 280, regNo: '25091A05FR', name: 'JAKKULA SEBHILASH YADAV', password: '14-04-2007', section: 'Group 2' },
  { sNo: 281, regNo: '25091A05FS', name: 'SHAIK SHAFIA SHABNAM', password: '06-12-2006', section: 'Group 2' },
  { sNo: 282, regNo: '25091A05FT', name: 'SHAIK SHAHEENA TABASUM', password: '18-01-2007', section: 'Group 2' },
  { sNo: 283, regNo: '25091A05FU', name: 'GADDAM SHALINI SUDHESHNA', password: '30-08-2008', section: 'Group 2' },
  { sNo: 284, regNo: '25091A05FV', name: 'JUTURU SHARATH CHANDRA GOUD', password: '03-11-2006', section: 'Group 2' },
  { sNo: 285, regNo: '25091A05FW', name: 'SANNAPENNAPPAGARI SHASI KUMAR', password: '17-07-2007', section: 'Group 2' },
  { sNo: 286, regNo: '25091A05FX', name: 'KUDUMULA SHYAM SUCHARITHA', password: '23-07-2008', section: 'Group 2' },
  { sNo: 287, regNo: '25091A05FY', name: 'MALA SIDDU', password: '18-07-2008', section: 'Group 2' },
  { sNo: 288, regNo: '25091A05G0', name: 'ANKE SIMHADRI', password: '25-05-2007', section: 'Group 2' },
  { sNo: 289, regNo: '25091A05G1', name: 'DASARI SIRI', password: '01-09-2007', section: 'Group 2' },
  { sNo: 290, regNo: '25091A05G2', name: 'DUDDEKUNTA SIVAKUMAR', password: '29-09-2006', section: 'Group 2' },
  { sNo: 291, regNo: '25091A05G3', name: 'ARIGELA SIVA POOJITHA', password: '12-12-2006', section: 'Group 2' },
  { sNo: 292, regNo: '25091A05G4', name: 'CHAGALAMARRI SIVA RAMAPRASAD', password: '30-05-2008', section: 'Group 2' },
  { sNo: 293, regNo: '25091A05G5', name: 'PONNURU SIVA SAI HARSHA', password: '22-09-2007', section: 'Group 2' },
  { sNo: 294, regNo: '25091A05G6', name: 'GUDDETI SIVA SAI SIDHARTHA', password: '19-08-2007', section: 'Group 2' },
  { sNo: 295, regNo: '25091A05G7', name: 'GUDDETI SIVA SAI NATH', password: '22-07-2007', section: 'Group 2' },
  { sNo: 296, regNo: '25091A05G8', name: 'KATAM SNEHA', password: '25-07-2007', section: 'Group 2' },
  { sNo: 297, regNo: '25091A05G9', name: 'CHARMALA SNEHA LATHA', password: '18-08-2007', section: 'Group 2' },
  { sNo: 298, regNo: '25091A05GA', name: 'YADIKI SNEHA', password: '22-06-2008', section: 'Group 2' },
  { sNo: 299, regNo: '25091A05GB', name: 'BOMMAREDDY SNEHALATHA REDDY', password: '01-05-2008', section: 'Group 2' },
  { sNo: 300, regNo: '25091A05GC', name: 'VELURI SNEHALATHA', password: '25-12-2007', section: 'Group 2' },
  { sNo: 301, regNo: '25091A05GD', name: 'THIRUPATI SNEHITHA', password: '25-03-2008', section: 'Group 2' },
  { sNo: 302, regNo: '25091A05GE', name: 'JAKKULA SOWJANYA', password: '20-03-2008', section: 'Group 2' },
  { sNo: 303, regNo: '25091A05GF', name: 'B SPANDANA', password: '01-08-2007', section: 'Group 2' },
  { sNo: 304, regNo: '25091A05GG', name: 'GOGULA SPURTHI', password: '28-03-2007', section: 'Group 2' },
  { sNo: 305, regNo: '25091A05GH', name: 'PEDDI REDDY SRAVAN KUMAR REDDY', password: '28-03-2007', section: 'Group 2' },
  { sNo: 306, regNo: '25091A05GJ', name: 'CHIMMANI SREE DEEKSHITA', password: '10-02-2008', section: 'Group 2' },
  { sNo: 307, regNo: '25091A05GK', name: 'KORA SREEJA', password: '30-08-2007', section: 'Group 2' },
  { sNo: 308, regNo: '25091A05GM', name: 'PETLA SRI HARI SAI SHARAN', password: '24-10-2007', section: 'Group 2' },
  { sNo: 309, regNo: '25091A05GN', name: 'BESTHA SRI PRANAV', password: '20-07-2007', section: 'Group 2' },
  { sNo: 310, regNo: '25091A05GP', name: 'MADDURU SRINATH', password: '12-03-2006', section: 'Group 2' },
  { sNo: 311, regNo: '25091A05GQ', name: 'BOYA SRINIVASA CHARAN', password: '27-08-2008', section: 'Group 2' },
  { sNo: 312, regNo: '25091A05GR', name: 'SRINIVASULU YERUKULA', password: '11-04-2006', section: 'Group 2' },
  { sNo: 313, regNo: '25091A05GS', name: 'VELPULA SRUJAN', password: '17-03-2006', section: 'Group 2' },
  { sNo: 314, regNo: '25091A05GT', name: 'SAPPOGU STHUTHI', password: '30-12-2007', section: 'Group 2' },
  { sNo: 315, regNo: '25091A05GU', name: 'SANAM SUBBALATHA', password: '10-09-2007', section: 'Group 2' },
  { sNo: 316, regNo: '25091A05GV', name: 'YERUKALI SUBBARAYUDU', password: '26-07-2007', section: 'Group 2' },
  { sNo: 317, regNo: '25091A05GW', name: 'M V S SUHRITHA', password: '15-11-2007', section: 'Group 2' },
  { sNo: 318, regNo: '25091A05GX', name: 'GYARA SUJATHA', password: '30-03-2008', section: 'Group 2' },
  { sNo: 319, regNo: '25091A05GY', name: 'EDIGA SUMANTH GOUD', password: '19-08-2006', section: 'Group 2' },
  { sNo: 320, regNo: '25091A05H0', name: 'PULI SUMANTH', password: '29-08-2007', section: 'Group 2' },
  { sNo: 321, regNo: '25091A05H1', name: 'PANDIPADU SURENDRA', password: '27-12-2007', section: 'Group 2' },
  { sNo: 322, regNo: '25091A05H2', name: 'SANGALA SUSHMA', password: '07-12-2007', section: 'Group 2' },
  { sNo: 323, regNo: '25091A05H3', name: 'MEKA SUSMANTH', password: '22-11-2007', section: 'Group 2' },
  { sNo: 324, regNo: '25091A05H4', name: 'PALLAPATI REDDY SWETHA SREE', password: '03-05-2008', section: 'Group 2' },
  { sNo: 325, regNo: '25091A05H5', name: 'CHENNA TEJA KIRAN', password: '24-07-2007', section: 'Group 2' },
  { sNo: 326, regNo: '25091A05H6', name: 'A THANUJA', password: '10-05-2008', section: 'Group 2' },
  { sNo: 327, regNo: '25091A05H7', name: 'ILLURU THISHANTH REDDY', password: '20-08-2007', section: 'Group 2' },
  { sNo: 328, regNo: '25091A05H8', name: 'GOSI THULASI', password: '16-09-2007', section: 'Group 2' },
  { sNo: 329, regNo: '25091A05H9', name: 'VATTEM THULASI', password: '06-04-2007', section: 'Group 2' },
  { sNo: 330, regNo: '25091A05HA', name: 'CHOWDAM UMESH', password: '03-06-2008', section: 'Group 2' },
  { sNo: 331, regNo: '25091A05HB', name: 'MUDE UMESH NAIK', password: '28-12-2008', section: 'Group 2' },
  { sNo: 332, regNo: '25091A05HC', name: 'JUTURU USHA', password: '10-02-2008', section: 'Group 2' },
  { sNo: 333, regNo: '25091A05HD', name: 'PILLELLA VAISHNAVI', password: '10-06-2008', section: 'Group 2' },
  { sNo: 334, regNo: '25091A05HE', name: 'K VAMSHI', password: '07-11-2006', section: 'Group 2' },
  { sNo: 335, regNo: '25091A05HF', name: 'TAPPETA VAMSI KRISHNA REDDY', password: '19-01-2008', section: 'Group 2' },
  { sNo: 336, regNo: '25091A05HG', name: 'NALLABOTHULA VAMSI', password: '10-11-2007', section: 'Group 2' },
  { sNo: 337, regNo: '25091A05HH', name: 'PANDIBOTU VANDANA', password: '04-10-2007', section: 'Group 2' },
  { sNo: 338, regNo: '25091A05HK', name: 'CHINDULA VARUN KUMAR', password: '13-12-2006', section: 'Group 2' },
  { sNo: 339, regNo: '25091A05HN', name: 'MANGALI VEDHA SREE', password: '04-09-2007', section: 'Group 2' },
  { sNo: 340, regNo: '25091A05HP', name: 'POTARAJU VEENA RAHITYA', password: '25-11-2007', section: 'Group 2' },
  { sNo: 341, regNo: '25091A05HQ', name: 'GADAMURI VEERENDRA', password: '21-10-2005', section: 'Group 2' },
  { sNo: 342, regNo: '25091A05HR', name: 'BOMMIREDDY VENKATA CHARITHA REDDY', password: '06-04-2008', section: 'Group 2' },
  { sNo: 343, regNo: '25091A05HS', name: 'BORRA VENKATA GNANA VARUN KUMAR REDDY', password: '10-08-2008', section: 'Group 2' },
  { sNo: 344, regNo: '25091A05HT', name: 'VADDEMPURI VENKATA GURU PRASAD REDDY', password: '26-01-2007', section: 'Group 2' },
  { sNo: 345, regNo: '25091A05HU', name: 'MUNGARA VENKATA KRISHNA MANASWINI', password: '17-06-2007', section: 'Group 2' },
  { sNo: 346, regNo: '25091A05HV', name: 'MAHANKALI VENKATA KRISHNA SUMADHAR', password: '09-01-2007', section: 'Group 2' },
  { sNo: 347, regNo: '25091A05HW', name: 'SAMPANGI VENKATA MAHALAKSHMI', password: '20-07-2008', section: 'Group 2' },
  { sNo: 348, regNo: '25091A05HX', name: 'GANTA VENKATA SUBBAIAH', password: '19-10-2007', section: 'Group 2' },
  { sNo: 349, regNo: '25091A05HY', name: 'GHADIYARAM VENKATA SUBRAMANYAM', password: '10-08-2008', section: 'Group 2' },
  { sNo: 350, regNo: '25091A05J0', name: 'MEESALA VENKATA SURENDRA', password: '30-06-2008', section: 'Group 2' },
  { sNo: 351, regNo: '25091A05J1', name: 'RASIPOYINA VENKATA VIMALA', password: '02-08-2008', section: 'Group 2' },
  { sNo: 352, regNo: '25091A05J2', name: 'ADLIGI VENNALA', password: '02-07-2007', section: 'Group 2' },
  { sNo: 353, regNo: '25091A05J3', name: 'ANNALADASULA VENNELA', password: '08-08-2007', section: 'Group 2' },
  { sNo: 354, regNo: '25091A05J4', name: 'KURUVA VENUGOPAL', password: '01-01-2006', section: 'Group 2' },
  { sNo: 355, regNo: '25091A05J5', name: 'MURAHARI VINAY KUMAR', password: '19-02-2007', section: 'Group 2' },
  { sNo: 356, regNo: '25091A05J6', name: 'SINGAMALA VINAY KUMAR REDDY', password: '11-10-2006', section: 'Group 2' },
  { sNo: 357, regNo: '25091A05J7', name: 'AVULA VISHNU VARDHAN', password: '01-06-2008', section: 'Group 2' },
  { sNo: 358, regNo: '25091A05J8', name: 'KALLADI VISHNU VARDHAN', password: '28-07-2008', section: 'Group 2' },
  { sNo: 359, regNo: '25091A05J9', name: 'SAKE VISHNUVARDHAN', password: '14-06-2007', section: 'Group 2' },
  { sNo: 360, regNo: '25091A05JA', name: 'BOYA VISHWANATH', password: '18-05-2008', section: 'Group 2' },
  { sNo: 361, regNo: '25091A05JB', name: 'SOORAPUREDDY VYSHNAVI', password: '02-10-2007', section: 'Group 2' },
  { sNo: 362, regNo: '25091A05JC', name: 'SONTAM YASHASWINI', password: '28-08-2008', section: 'Group 2' },
  { sNo: 363, regNo: '25091A05JD', name: 'Y B YASHASWINI', password: '01-03-2008', section: 'Group 2' },
  { sNo: 364, regNo: '25091A05JE', name: 'VADLA YASHVITHA', password: '22-08-2007', section: 'Group 2' },
  { sNo: 365, regNo: '25091A05JF', name: 'RUPANAGUDI YASIN BABU', password: '26-07-2008', section: 'Group 2' },
  { sNo: 366, regNo: '25091A05JG', name: 'SHAIK YASIN', password: '17-04-2006', section: 'Group 2' },
  { sNo: 367, regNo: '25091A05JH', name: 'MALA YASWANTH', password: '01-07-2008', section: 'Group 2' },
  { sNo: 368, regNo: '25091A05JJ', name: 'UMMANAMYNA YASWANTH', password: '08-04-2007', section: 'Group 2' },
  { sNo: 369, regNo: '25091A05JK', name: 'SOMA YESWANTHI', password: '19-09-2007', section: 'Group 2' },
  { sNo: 370, regNo: '25091A05JM', name: 'TANGUTURI YUGANDHAR REDDY', password: '02-06-2006', section: 'Group 2' },
  { sNo: 371, regNo: '25091A05JN', name: 'SHAIK MALIGE ZOYA', password: '11-09-2007', section: 'Group 2' },
  // Lateral Entry Group A (26095A0501 to 26095A0522)
  { sNo: 372, regNo: '26095A0501', name: 'VENKATA SWAMIGALLA AKSHAY KUMAR', password: '06-08-2007', section: 'Group 1' },
  { sNo: 373, regNo: '26095A0502', name: 'GUNDI ANAND', password: '13-06-2005', section: 'Group 1' },
  { sNo: 374, regNo: '26095A0503', name: 'KUMMARA ARAVIND', password: '16-07-2008', section: 'Group 1' },
  { sNo: 375, regNo: '26095A0504', name: 'KAKANURU ARTHI', password: '18-05-2007', section: 'Group 1' },
  { sNo: 376, regNo: '26095A0505', name: 'NIZAM BHAVANI', password: '24-08-2008', section: 'Group 1' },
  { sNo: 377, regNo: '26095A0506', name: 'BETHAPALLI BHAVANI SANKAR', password: '01-01-2006', section: 'Group 1' },
  { sNo: 378, regNo: '26095A0507', name: 'MUTTHARAYAPALLE CHANDRA DHARANI', password: '14-07-2007', section: 'Group 1' },
  { sNo: 379, regNo: '26095A0508', name: 'N CHANDU', password: '20-05-2007', section: 'Group 1' },
  { sNo: 380, regNo: '26095A0509', name: 'DINNEM DINESH REDDY', password: '30-10-2006', section: 'Group 1' },
  { sNo: 381, regNo: '26095A0510', name: 'CHENCHU ESWARAYASWANTH REDDY', password: '19-04-2007', section: 'Group 1' },
  { sNo: 382, regNo: '26095A0511', name: 'ESARI GOUTHAM', password: '18-11-2007', section: 'Group 1' },
  { sNo: 383, regNo: '26095A0512', name: 'KURUVA HARI SEKHAR', password: '15-06-2007', section: 'Group 1' },
  { sNo: 384, regNo: '26095A0513', name: 'KATTI HEMANTH KUMAR', password: '01-01-2007', section: 'Group 1' },
  { sNo: 385, regNo: '26095A0514', name: 'GUDEM HITHESH', password: '12-08-2009', section: 'Group 1' },
  { sNo: 386, regNo: '26095A0515', name: 'KADIRI JASWANTH KUMAR GOUD', password: '03-07-2008', section: 'Group 1' },
  { sNo: 387, regNo: '26095A0516', name: 'SHERI KRISHNA KUMAR REDDY', password: '05-06-2008', section: 'Group 1' },
  { sNo: 388, regNo: '26095A0517', name: 'CHOWDAM KUSUMA VARDHINI', password: '23-07-2008', section: 'Group 1' },
  { sNo: 389, regNo: '26095A0518', name: 'AMIRISETTY LAKSHMI PRASANNA', password: '27-04-2006', section: 'Group 1' },
  { sNo: 390, regNo: '26095A0519', name: 'YANAMALA LAKSHMI RAMANA', password: '07-05-2005', section: 'Group 1' },
  { sNo: 391, regNo: '26095A0520', name: 'BHUPURI GANGAPPA GARI MAHESH BABU', password: '17-06-2008', section: 'Group 1' },
  { sNo: 392, regNo: '26095A0521', name: 'SUNKARI MAHESWARI', password: '01-01-2005', section: 'Group 1' },
  { sNo: 393, regNo: '26095A0522', name: 'KUNCHAM MANIDEEP REDDY', password: '10-12-2006', section: 'Group 1' },
  // Lateral Entry Group B (26095A0523 to 26095A0544)
  { sNo: 394, regNo: '26095A0523', name: 'GAJULA SHAIK MOHAMMAD HUSSAIN BASHA', password: '25-11-2007', section: 'Group 2' },
  { sNo: 395, regNo: '26095A0524', name: 'BADIMELA MUNI ROOPA', password: '03-01-2008', section: 'Group 2' },
  { sNo: 396, regNo: '26095A0525', name: 'BATHULA NAGA YASWANTH', password: '05-05-2007', section: 'Group 2' },
  { sNo: 397, regNo: '26095A0526', name: 'PALEGARI NARESH NAIDU', password: '29-02-2008', section: 'Group 2' },
  { sNo: 398, regNo: '26095A0527', name: 'SHAIK RAHIMUNNISA', password: '12-10-2007', section: 'Group 2' },
  { sNo: 399, regNo: '26095A0528', name: 'DASARI RAJA PREM DEV', password: '20-02-2008', section: 'Group 2' },
  { sNo: 400, regNo: '26095A0529', name: 'BOLLIPALLI SAI MANOJ', password: '18-01-2008', section: 'Group 2' },
  { sNo: 401, regNo: '26095A0530', name: 'YATHAM SAMBASIVAREDDY', password: '15-06-2007', section: 'Group 2' },
  { sNo: 402, regNo: '26095A0531', name: 'KANDU SANTHOSH', password: '21-05-2007', section: 'Group 2' },
  { sNo: 403, regNo: '26095A0532', name: 'PAMALA SASI VARDHAN', password: '06-10-2006', section: 'Group 2' },
  { sNo: 404, regNo: '26095A0533', name: 'K SHAFINA KHANAM', password: '20-02-2006', section: 'Group 2' },
  { sNo: 405, regNo: '26095A0534', name: 'THUVVAPALLE SNEHA LATHA', password: '12-03-2008', section: 'Group 2' },
  { sNo: 406, regNo: '26095A0535', name: 'SALINDRA SREENATH', password: '21-08-2008', section: 'Group 2' },
  { sNo: 407, regNo: '26095A0536', name: 'MEESALA SRUTHI KEERTHI', password: '28-08-2008', section: 'Group 2' },
  { sNo: 408, regNo: '26095A0537', name: 'KANCHANA SUDHEER', password: '24-12-2006', section: 'Group 2' },
  { sNo: 409, regNo: '26095A0538', name: 'SHAIK THANVEER SALMAN', password: '09-06-2006', section: 'Group 2' },
  { sNo: 410, regNo: '26095A0539', name: 'BOGISETTI USHA SREE', password: '03-09-2007', section: 'Group 2' },
  { sNo: 411, regNo: '26095A0540', name: 'KUKIDI VANI', password: '05-12-2006', section: 'Group 2' },
  { sNo: 412, regNo: '26095A0541', name: 'PEDDINENI VASANTHI', password: '31-12-2007', section: 'Group 2' },
  { sNo: 413, regNo: '26095A0542', name: 'KEERTHIPALLE VENKATA BHAVITHA', password: '20-06-2008', section: 'Group 2' },
  { sNo: 414, regNo: '26095A0543', name: 'NAGARURI VENKATESH', password: '15-03-2008', section: 'Group 2' },
  { sNo: 415, regNo: '26095A0544', name: 'EDIGA VENKATESWARLU GOUD', password: '09-07-2006', section: 'Group 2' },
  // Re-admitted / 24-Batch Students in 2nd Year
  { sNo: 416, regNo: '24091A0549', name: 'DOLLU CHANDRA KUMAR', password: '27-07-2005', section: 'Group 1' },
  { sNo: 417, regNo: '24091A05A0', name: 'BANNOTH HARINAIK', password: '16-06-2006', section: 'Group 1' },
  { sNo: 418, regNo: '24091A05B1', name: 'GUNDI JOHN VICTOR', password: '22-11-2005', section: 'Group 1' },
  { sNo: 419, regNo: '24091A05CW', name: 'SHAIK MOHAMMED TAUHEED', password: '19-05-2005', section: 'Group 1' },
  { sNo: 420, regNo: '24091A05EE', name: 'NALLABOTHULA PRATHUNA DEEP', password: '08-08-2005', section: 'Group 2' },
  { sNo: 421, regNo: '24091A05H7', name: 'EDIGA SUMITHRA', password: '25-09-2005', section: 'Group 2' },
  { sNo: 422, regNo: '24091A05JT', name: 'SUNKARI VENKATA SAI PRAGNAN', password: '06-12-2006', section: 'Group 2' },
];

function seedYear2Students(databaseInstance) {
  const d = databaseInstance || db;
  const now = new Date().toISOString();

  console.log(`[SeedYear2] Seeding ${year2StudentsList.length} RGMCET CSE 2nd Year students and creating accounts...`);

  const checkUserStmt = d.prepare('SELECT id FROM users WHERE UPPER(username) = ?');
  const insertUserStmt = d.prepare(`
    INSERT INTO users (username, password_hash, role, created_at)
    VALUES (?, ?, 'STUDENT', ?)
  `);
  const updateUserPwStmt = d.prepare('UPDATE users SET password_hash = ? WHERE id = ?');

  const checkStudentStmt = d.prepare('SELECT id FROM students WHERE UPPER(reg_no) = ?');
  const insertStudentStmt = d.prepare(`
    INSERT INTO students (
      user_id, reg_no, name, academic_year, semester, section, email, phone, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'ACTIVE', ?)
  `);
  const updateStudentStmt = d.prepare(`
    UPDATE students 
    SET name = ?, academic_year = ?, semester = ?, section = ?, email = ?, status = 'ACTIVE'
    WHERE id = ?
  `);

  d.exec('BEGIN TRANSACTION');

  try {
    let createdCount = 0;
    let updatedCount = 0;
    let removedCount = 0;

    const validRegs = new Set(year2StudentsList.map(s => s.regNo.toUpperCase()));

    // Remove obsolete Year 2 students not in the updated list (if they have no selections)
    const existingY2 = d.prepare('SELECT id, user_id, reg_no FROM students WHERE academic_year = 2').all();
    for (const ex of existingY2) {
      if (!validRegs.has(ex.reg_no.toUpperCase())) {
        const hasSel = d.prepare('SELECT COUNT(*) as c FROM selections WHERE student_id = ?').get(ex.id).c;
        if (hasSel === 0) {
          d.prepare('DELETE FROM students WHERE id = ?').run(ex.id);
          d.prepare('DELETE FROM users WHERE id = ?').run(ex.user_id);
          removedCount++;
        } else {
          d.prepare("UPDATE students SET status = 'INACTIVE' WHERE id = ?").run(ex.id);
        }
      }
    }

    for (const s of year2StudentsList) {
      const regUpper = s.regNo.toUpperCase();
      const section = s.section;
      const email = `${regUpper.toLowerCase()}@rgmcet.edu.in`;
      const hash = bcrypt.hashSync(s.password, 8);

      let existingUser = checkUserStmt.get(regUpper);
      let userId;

      if (!existingUser) {
        const uRes = insertUserStmt.run(regUpper, hash, now);
        userId = uRes.lastInsertRowid;
      } else {
        userId = existingUser.id;
        updateUserPwStmt.run(hash, userId);
      }

      const existingStudent = checkStudentStmt.get(regUpper);
      if (!existingStudent) {
        insertStudentStmt.run(
          userId,
          regUpper,
          s.name,
          2, // 2nd Year
          4, // 2nd Semester (II-II)
          section,
          email,
          null,
          now
        );
        createdCount++;
      } else {
        updateStudentStmt.run(
          s.name,
          2,
          4,
          section,
          email,
          existingStudent.id
        );
        updatedCount++;
      }
    }

    d.exec('COMMIT');
    console.log(`[SeedYear2] Completed! Created: ${createdCount}, Updated: ${updatedCount}, Removed: ${removedCount}. Total Year 2 students: ${year2StudentsList.length}`);
    return { createdCount, updatedCount, removedCount, total: year2StudentsList.length };
  } catch (error) {
    d.exec('ROLLBACK');
    console.error('[SeedYear2] Error seeding Year 2 students:', error);
    throw error;
  }
}

if (require.main === module) {
  seedYear2Students();
}

module.exports = {
  year2StudentsList,
  seedYear2Students
};
