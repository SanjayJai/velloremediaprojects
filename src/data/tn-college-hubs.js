function createCityHub(slug, city, district, popularCollegesFocus, nearbyColleges, customDescription) {
  return {
    slug,
    city,
    district,
    title: `College, IEEE & Internship Projects in ${city} — CSE, ECE, EEE, AI & Robotics`,
    description:
      customDescription ||
      `Final-year IEEE, CSE, ECE, EEE, AI, Robotics & IoT, Java, Web & Mobile App college projects in ${city} (${district}) for students from ${popularCollegesFocus}—starting ₹2,999 with IEEE Base Paper, Source Code, Offer Letter & Completion Certificate.`,
    popularCollegesFocus,
    nearbyColleges,
    highlights: [
      'IEEE 2025–26 Base Papers for CSE, ECE, EEE, IT, AI&DS, MCA & BCA',
      'Robotics, Embedded IoT, Python AI/ML, Java & Full-Stack Web Apps',
      'Individual from ₹2,999 · Group from ₹5,999 · Offer Letter + Completion Certificate',
    ],
    faqs: [
      {
        question: `Do you provide college final-year & IEEE projects in ${city}?`,
        answer: `Yes. Students across ${city} (${district}) receive IEEE/base paper implementation, working source code or hardware demo, abstract, full report, PPT, Official Internship Offer Letter on letterhead, and Completion Certificate.`,
      },
      {
        question: `Which engineering and arts/science streams are supported in ${city}?`,
        answer: `We support BE/BTech CSE, IT, ECE, EEE, AI&DS, AI&ML, Mechanical, Civil, plus MCA, BCA, BSc Computer Science, and Polytechnic final-year projects.`,
      },
      {
        question: `How do ${city} students receive live mentoring and setup?`,
        answer:
          city === 'Vellore'
            ? 'Vellore students can collaborate in person or online via live screen sharing across Review 1, Review 2, and Final Viva.'
            : `Students across ${city} receive scheduled 1-on-1 live online setup, code walkthroughs, hardware kit shipping (for ECE/Robotics), and viva defense preparation in Tamil & English.`,
      },
    ],
  };
}

/**
 * Reconciled Master City Inventory:
 * 20 Priority Tamil Nadu Cities + preserved Thiruvallur hub = 21 total city hubs.
 */
export const TN_COLLEGE_HUBS = [
  createCityHub(
    'vellore',
    'Vellore',
    'Vellore & Ranipet District',
    'Katpadi, Bagayam, Gudiyatham & Ranipet Campuses',
    [
      'VIT Vellore (Katpadi)',
      'Voorhees College (Vellore)',
      'Thanthai Periyar Government Institute of Technology (TPGIT, Bagayam)',
      'Thiruvalluvar University (Serkkadu)',
      'Auxilium College (Katpadi)',
      'Muthurangam Government Arts College (Otteri)',
      'Kingston Engineering College (Chittoor Main Rd)',
      'C. Abdul Hakeem College of Engineering & Technology (Melvisharam)',
      'D.K.M. College for Women (Vellore)',
    ],
  ),
  createCityHub(
    'chennai',
    'Chennai',
    'Chennai Metro District',
    'Guindy, OMR, Tambaram, Anna Nagar & Avadi Campuses',
    [
      'College of Engineering Guindy (CEG, Anna University)',
      'MIT Campus (Chromepet)',
      'SSN College of Engineering (OMR)',
      'Sathyabama Institute & SRM Ramapuram / Kattankulathur Corridor',
      'Loyola College, Madras Christian College (MCC Tambaram) & DG Vaishnav College',
      'St. Joseph’s & Panimalar Engineering Campuses',
    ],
  ),
  createCityHub(
    'coimbatore',
    'Coimbatore',
    'Coimbatore District',
    'Peelamedu, Saravanampatti & Pollachi Campuses',
    [
      'PSG College of Technology (Peelamedu)',
      'Coimbatore Institute of Technology (CIT)',
      'Government College of Technology (GCT Coimbatore)',
      'Kumaraguru College of Technology (Saravanampatti)',
      'Sri Krishna College of Engineering & PSG College of Arts and Science',
    ],
  ),
  createCityHub(
    'madurai',
    'Madurai',
    'Madurai District',
    'Thiruparankundram, Anna Nagar & Melur Colleges',
    [
      'Thiagarajar College of Engineering (TCE, Thiruparankundram)',
      'Madurai Kamaraj University (Palkalai Nagar)',
      'The American College & Lady Doak College',
      'Velammal College of Engineering & Technology (Viraganoor)',
      'Fatima College & Mannar Thirumalai Naicker College',
    ],
  ),
  createCityHub(
    'trichy',
    'Tiruchirappalli',
    'Tiruchirappalli District',
    'Thuvakudi, Srirangam & Cantonment Colleges',
    [
      'NIT Tiruchirappalli (Thuvakudi)',
      'Bharathidasan University & St. Joseph’s College (Chatram)',
      'Bishop Heber College & National College',
      'Saranathan College of Engineering & MAM College',
    ],
  ),
  createCityHub(
    'salem',
    'Salem',
    'Salem District',
    'Omalur, Attur, Mettur & Fairlands Colleges',
    [
      'Government College of Engineering (GCE Salem)',
      'Sona College of Technology',
      'Periyar University & Sri Sarada College',
      'Knowledge Institute of Technology (KIOT) & Vinayaka Mission Campuses',
    ],
  ),
  createCityHub(
    'erode',
    'Erode',
    'Erode District',
    'Perundurai, Bhavani, Gobichettipalayam & Erode Campuses',
    [
      'Kongu Engineering College (Perundurai)',
      'Bannari Amman Institute of Technology (Sathyamangalam)',
      'IRTT / Government College of Engineering Erode',
      'Nandha Engineering College & Vellalar College for Women',
    ],
  ),
  createCityHub(
    'tirunelveli',
    'Tirunelveli',
    'Tirunelveli District',
    'Palayamkottai, Pettai & Ambasamudram Colleges',
    [
      'Government College of Engineering Tirunelveli',
      'Manonmaniam Sundaranar University (Abishekapatti)',
      'St. Xavier’s College & Sarah Tucker College (Palayamkottai)',
      'FX Engineering College & PSN College of Engineering',
    ],
  ),
  createCityHub(
    'thanjavur',
    'Thanjavur',
    'Thanjavur District',
    'Vallam, Kumbakonam, Pattukkottai & Thanjavur Colleges',
    [
      'SASTRA Deemed University (Thirumalaisamudram)',
      'Periyar Maniammai Institute of Science & Technology (Vallam)',
      'Tamil University & Raja Serfoji Government College',
      'Government Arts College Kumbakonam & Anjalai Ammal Mahalingam Engg',
    ],
  ),
  createCityHub(
    'kancheepuram',
    'Kanchipuram',
    'Kanchipuram & Chengalpattu District',
    'Sriperumbudur, Sunguvarchatram & Kattankulathur',
    [
      'Sri Venkateswara College of Engineering (SVCE, Sriperumbudur)',
      'Saveetha Engineering College & Rajalakshmi Engineering College',
      'SRM Kattankulathur & Crescent (Vandalur) Corridor',
      'Pachaiyappa’s College for Men (Kanchipuram)',
    ],
  ),
  createCityHub(
    'tiruppur',
    'Tiruppur',
    'Tiruppur District',
    'Avinashi, Dharapuram, Palladam & Kangeyam Campuses',
    [
      'Chikkanna Government Arts College (Tiruppur)',
      'LRG Government Arts College for Women',
      'Builders Engineering College (Kangeyam)',
      'NIFT-TEA College & Sasurie Engineering Campuses',
    ],
  ),
  createCityHub(
    'hosur',
    'Hosur',
    'Krishnagiri / Hosur Corridor',
    'Mathigiri, Bagalur & Shoolagiri Technical Colleges',
    [
      'Adhiyamaan College of Engineering (Hosur)',
      'PMC Tech (Er. Perumal Manimekalai College of Engineering)',
      'MGR College Arts & Science (Hosur)',
      'St. Peter’s Arts & Science College',
    ],
  ),
  createCityHub(
    'dindigul',
    'Dindigul',
    'Dindigul District',
    'Gandhigram, Nilakottai, Palani & Oddanchatram Colleges',
    [
      'Gandhigram Rural Institute (Deemed University)',
      'PSNA College of Engineering & Technology (Dindigul)',
      'SSM Institute of Engineering & Technology',
      'GTN Arts College & Arulmigu Palaniandavar College',
    ],
  ),
  createCityHub(
    'karur',
    'Karur',
    'Karur District',
    'Thalapatti, Kulithalai & Vangal Engineering Colleges',
    [
      'M. Kumarasamy College of Engineering (MKCE, Thalavapalayam)',
      'Chettinad College of Engineering & Technology (Puliyur)',
      'Government Arts College Karur & Valluvar College',
      'V.S.B. Engineering College (Karudayampalayam)',
    ],
  ),
  createCityHub(
    'namakkal',
    'Namakkal',
    'Namakkal District',
    'Tiruchengode, Rasipuram & Paramathi Velur Campuses',
    [
      'K.S. Rangasamy College of Technology (KSRCT, Tiruchengode)',
      'Mahendra Engineering College & Paavai Engineering College',
      'Muthayammal Engineering College (Rasipuram)',
      'Selvam College of Technology & Vivekanandha Educational Institutions',
    ],
  ),
  createCityHub(
    'cuddalore',
    'Cuddalore',
    'Cuddalore District',
    'Chidambaram, Neyveli, Panruti & Virudhachalam Colleges',
    [
      'Annamalai University (Chidambaram)',
      'Periyar Arts College (Cuddalore) & St. Joseph’s College',
      'CK College of Engineering & Technology',
      'Jawahar Science College (Neyveli) & Krishnasamy College',
    ],
  ),
  createCityHub(
    'villupuram',
    'Villupuram',
    'Villupuram & Kallakurichi District',
    'Tindivanam, Ulundurpet & Gingee Campuses',
    [
      'University College of Engineering Villupuram (Anna University)',
      'IFET College of Engineering (Gangarampalayam)',
      'Mailam Engineering College (Tindivanam)',
      'Arignar Anna Government Arts College (Villupuram)',
    ],
  ),
  createCityHub(
    'krishnagiri',
    'Krishnagiri',
    'Krishnagiri District',
    'Bargur, Pochampalli & Uthangarai Colleges',
    [
      'Government College of Engineering Bargur',
      'Government Arts College for Men & Women (Krishnagiri)',
      'Hosur–Krishnagiri Highway Engineering Campuses',
    ],
  ),
  createCityHub(
    'thoothukudi',
    'Thoothukudi',
    'Thoothukudi District',
    'Kovilpatti, Tiruchendur & Ettayapuram Colleges',
    [
      'V.O. Chidambaram College & St. Mary’s College (Thoothukudi)',
      'University V.O.C. College of Engineering',
      'National Engineering College (NEC, Kovilpatti)',
      'Dr. Sivanthi Aditanar College of Engineering (Tiruchendur)',
    ],
  ),
  createCityHub(
    'sivakasi',
    'Sivakasi',
    'Virudhunagar / Sivakasi District',
    'Virudhunagar, Rajapalayam & Srivilliputhur Campuses',
    [
      'Mepco Schlenk Engineering College (Sivakasi)',
      'Kalasalingam Academy of Research & Education (Krishnankoil)',
      'Ayya Nadar Janaki Ammal College (ANJAC, Sivakasi)',
      'Kamaraj College of Engineering & Virudhunagar Hindu Nadars’ Senthikumara Nadar College',
    ],
  ),
  createCityHub(
    'thiruvallur',
    'Thiruvallur',
    'Thiruvallur District',
    'Avadi, Poonamallee, Ambattur & Gummidipoondi Campuses',
    [
      'Vel Tech Rangarajan Dr. Sagunthala R&D Institute (Avadi)',
      'SA Engineering College (Thiruverkadu)',
      'Prathyusha Engineering College (Thiruvallur)',
      'RMK / RMD Engineering Colleges (Kavaraipettai / Gummidipoondi)',
    ],
  ),
];
