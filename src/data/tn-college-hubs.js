function createCityHub(slug, city, popularCollegesFocus, customDescription) {
  return {
    slug,
    city,
    title: `College & Internship Projects in ${city} — Final Year Project Ideas`,
    description:
      customDescription ||
      `Best college projects and final year internship project ideas in ${city} for BE, BTech, MCA, BCA & BSc students (${popularCollegesFocus}) across AI, Robotics & IoT, Java, Web & Mobile Apps—starting ₹2,999 with Official Offer Letter & Completion Certificate.`,
    popularCollegesFocus,
    highlights: [
      'AI, Robotics, Java, Python, Web & Mobile Apps',
      'Individual from ₹2,999 · Group from ₹5,999',
      'Official Offer Letter + Completion Certificate',
    ],
    faqs: [
      {
        question: `Do you provide college final-year internship projects in ${city}?`,
        answer: `Yes. Students in ${city} receive complete working source code, IEEE/base paper reference, report, PPT, Official Internship Offer Letter on letterhead, and Completion Certificate.`,
      },
      {
        question: `How do ${city} students receive live mentoring and setup?`,
        answer:
          city === 'Vellore'
            ? 'Vellore students can collaborate in person or online via live screen sharing across Review 1, Review 2, and Final Viva.'
            : `Students across ${city} receive scheduled 1-on-1 live online setup, code walkthroughs, and viva defense preparation in Tamil & English.`,
      },
    ],
  };
}

/**
 * Reconciled Master City Inventory:
 * 20 Priority Tamil Nadu Cities + preserved Thiruvallur hub = 21 total city hubs.
 */
export const TN_COLLEGE_HUBS = [
  createCityHub('vellore', 'Vellore', 'Katpadi, Bagayam, Gudiyatham & Ranipet Colleges'),
  createCityHub('chennai', 'Chennai', 'OMR, Tambaram, Guindy, Anna Nagar & Avadi Campuses'),
  createCityHub('coimbatore', 'Coimbatore', 'Peelamedu, Saravanampatti & Pollachi Campuses'),
  createCityHub('madurai', 'Madurai', 'Thiruparankundram, Anna Nagar & Melur Colleges'),
  createCityHub('trichy', 'Tiruchirappalli', 'Thuvakudi, Srirangam & Cantonment Colleges'),
  createCityHub('salem', 'Salem', 'Omalur, Attur, Mettur & Fairlands Colleges'),
  createCityHub('erode', 'Erode', 'Perundurai, Bhavani, Gobichettipalayam & Erode Campuses'),
  createCityHub('tirunelveli', 'Tirunelveli', 'Palayamkottai, Pettai & Ambasamudram Colleges'),
  createCityHub('thanjavur', 'Thanjavur', 'Vallam, Kumbakonam, Pattukkottai & Thanjavur Colleges'),
  createCityHub('kancheepuram', 'Kanchipuram', 'Sriperumbudur, Sunguvarchatram & Kattankulathur'),
  createCityHub('tiruppur', 'Tiruppur', 'Avinashi, Palladam, Dharapuram & Udumalpet Colleges'),
  createCityHub('hosur', 'Hosur', 'Hosur SIPCOT, Denkanikottai & Bagalur Road Colleges'),
  createCityHub('dindigul', 'Dindigul', 'Gandhigram, Palani, Oddanchatram & Natham Colleges'),
  createCityHub('karur', 'Karur', 'Kulithalai, Aravakurichi & Karur Engineering Campuses'),
  createCityHub('namakkal', 'Namakkal', 'Tiruchengode, Rasipuram & Paramathi Velur Colleges'),
  createCityHub('cuddalore', 'Cuddalore', 'Chidambaram, Neyveli, Panruti & Virudhachalam Colleges'),
  createCityHub('viluppuram', 'Villupuram', 'Villupuram, Tindivanam, Gingee & Vikravandi Colleges'),
  createCityHub('krishnagiri', 'Krishnagiri', 'Bargur, Pochampalli & Krishnagiri District Colleges'),
  createCityHub('thoothukudi', 'Thoothukudi', 'Kovilpatti, Sawyerpuram & Thoothukudi Port Campuses'),
  createCityHub('sivakasi', 'Sivakasi', 'Virudhunagar, Srivilliputhur & Sivakasi Colleges'),
  createCityHub('tiruvallur', 'Thiruvallur', 'Avadi, Poonamallee, Ambattur & Gummidipoondi Colleges'),
];
