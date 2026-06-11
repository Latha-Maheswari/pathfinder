const colleges = [
  // CHENNAI
  {
    id: 1,
    name: "Presidency College",
    district: "chennai",
    type: "govt",
    typeLabel: "Govt College",
    courses: ["BA", "BSc", "B.Com", "BCA"],
    streams: ["science", "commerce", "arts"],
    fee: "₹3,000–8,000/yr",
    established: "1840",
    affiliation: "University of Madras",
    contact: "044-28544894"
  },
  {
    id: 2,
    name: "Queen Mary's College",
    district: "chennai",
    type: "govt",
    typeLabel: "Govt College (Women)",
    courses: ["BA", "BSc", "B.Com", "BCA"],
    streams: ["science", "commerce", "arts"],
    fee: "₹2,500–7,000/yr",
    established: "1914",
    affiliation: "University of Madras",
    contact: "044-28275168"
  },
  {
    id: 3,
    name: "Pachaiyappa's College",
    district: "chennai",
    type: "aided",
    typeLabel: "Govt Aided",
    courses: ["BA", "BSc", "B.Com", "BBA"],
    streams: ["science", "commerce", "arts"],
    fee: "₹4,000–10,000/yr",
    established: "1842",
    affiliation: "University of Madras",
    contact: "044-26420890"
  },

  // COIMBATORE
  {
    id: 4,
    name: "Government Arts College Coimbatore",
    district: "coimbatore",
    type: "govt",
    typeLabel: "Govt College",
    courses: ["BA", "BSc", "B.Com"],
    streams: ["science", "commerce", "arts"],
    fee: "₹2,000–6,000/yr",
    established: "1921",
    affiliation: "Bharathiar University",
    contact: "0422-2432353"
  },
  {
    id: 5,
    name: "PSG College of Arts & Science",
    district: "coimbatore",
    type: "autonomous",
    typeLabel: "Autonomous Aided",
    courses: ["BA", "BSc", "B.Com", "BCA", "BBA"],
    streams: ["science", "commerce", "arts"],
    fee: "₹8,000–20,000/yr",
    established: "1947",
    affiliation: "Bharathiar University",
    contact: "0422-4344000"
  },

  // MADURAI
  {
    id: 6,
    name: "Government Arts College Madurai",
    district: "madurai",
    type: "govt",
    typeLabel: "Govt College",
    courses: ["BA", "BSc", "B.Com"],
    streams: ["science", "commerce", "arts"],
    fee: "₹2,000–6,000/yr",
    established: "1868",
    affiliation: "Madurai Kamaraj University",
    contact: "0452-2340687"
  },
  {
    id: 7,
    name: "Lady Doak College",
    district: "madurai",
    type: "autonomous",
    typeLabel: "Autonomous Aided (Women)",
    courses: ["BA", "BSc", "B.Com", "BCA"],
    streams: ["science", "commerce", "arts"],
    fee: "₹6,000–15,000/yr",
    established: "1948",
    affiliation: "Madurai Kamaraj University",
    contact: "0452-2530527"
  },

  // SALEM
  {
    id: 8,
    name: "Government Arts College Salem",
    district: "salem",
    type: "govt",
    typeLabel: "Govt College",
    courses: ["BA", "BSc", "B.Com", "BCA"],
    streams: ["science", "commerce", "arts"],
    fee: "₹2,000–6,000/yr",
    established: "1966",
    affiliation: "Periyar University",
    contact: "0427-2317966"
  },
  {
    id: 9,
    name: "Government College of Engineering Salem",
    district: "salem",
    type: "govt",
    typeLabel: "Govt Engineering College",
    courses: ["B.Tech"],
    streams: ["science"],
    fee: "₹15,000–25,000/yr",
    established: "1983",
    affiliation: "Anna University",
    contact: "0427-2345678"
  },
  {
    id: 10,
    name: "Periyar University College of Arts & Science",
    district: "salem",
    type: "govt",
    typeLabel: "University Dept",
    courses: ["BA", "BSc", "B.Com", "BBA"],
    streams: ["science", "commerce", "arts"],
    fee: "₹4,000–12,000/yr",
    established: "1997",
    affiliation: "Periyar University",
    contact: "0427-2345766"
  },

  // TRICHY
  {
    id: 11,
    name: "Government Arts College Trichy",
    district: "trichy",
    type: "govt",
    typeLabel: "Govt College",
    courses: ["BA", "BSc", "B.Com"],
    streams: ["science", "commerce", "arts"],
    fee: "₹2,000–6,000/yr",
    established: "1861",
    affiliation: "Bharathidasan University",
    contact: "0431-2701013"
  },
  {
    id: 12,
    name: "National College Trichy",
    district: "trichy",
    type: "autonomous",
    typeLabel: "Autonomous Aided",
    courses: ["BA", "BSc", "B.Com", "BCA", "BBA"],
    streams: ["science", "commerce", "arts"],
    fee: "₹5,000–15,000/yr",
    established: "1916",
    affiliation: "Bharathidasan University",
    contact: "0431-2700374"
  },

  // TIRUNELVELI
  {
    id: 13,
    name: "Government Arts & Science College Tirunelveli",
    district: "tirunelveli",
    type: "govt",
    typeLabel: "Govt College",
    courses: ["BA", "BSc", "B.Com", "BCA"],
    streams: ["science", "commerce", "arts"],
    fee: "₹2,000–6,000/yr",
    established: "1974",
    affiliation: "Manonmaniam Sundaranar University",
    contact: "0462-2578901"
  },

  // VELLORE
  {
    id: 14,
    name: "Government Arts College Vellore",
    district: "vellore",
    type: "govt",
    typeLabel: "Govt College",
    courses: ["BA", "BSc", "B.Com"],
    streams: ["science", "commerce", "arts"],
    fee: "₹2,000–6,000/yr",
    established: "1970",
    affiliation: "Thiruvalluvar University",
    contact: "0416-2245678"
  },

  // ERODE
  {
    id: 15,
    name: "Government Arts College Erode",
    district: "erode",
    type: "govt",
    typeLabel: "Govt College",
    courses: ["BA", "BSc", "B.Com", "BCA"],
    streams: ["science", "commerce", "arts"],
    fee: "₹2,000–6,000/yr",
    established: "1976",
    affiliation: "Periyar University",
    contact: "0424-2256789"
  },
   
  
    // THANJAVUR
  {
    id: 16,
    name: "Government Arts College Thanjavur",
    district: "thanjavur",
    type: "govt",
    typeLabel: "Govt College",
    courses: ["BA", "BSc", "B.Com"],
    streams: ["science", "commerce", "arts"],
    fee: "₹2,000–6,000/yr",
    established: "1964",
    affiliation: "Bharathidasan University",
    contact: "04362-231386"
  },
  {
    id: 17,
    name: "Rajah Serfoji Government College Thanjavur",
    district: "thanjavur",
    type: "govt",
    typeLabel: "Govt Autonomous College",
    courses: ["BA", "BSc", "B.Com", "BCA", "BBA"],
    streams: ["science", "commerce", "arts"],
    fee: "₹3,000–10,000/yr",
    established: "1954",
    affiliation: "Bharathidasan University",
    contact: "04362-230666"
  },
  {
    id: 18,
    name: "Government Engineering College Thanjavur",
    district: "thanjavur",
    type: "govt",
    typeLabel: "Govt Engineering College",
    courses: ["B.Tech"],
    streams: ["science"],
    fee: "₹15,000–25,000/yr",
    established: "1984",
    affiliation: "Anna University",
    contact: "04362-227550"
  }
  
];

// ─── STATE ────────────────────────────────────────────────
let activeDistrict = 'all';
let activeCourse   = 'all';
let activeStream   = 'all';

// ─── RENDER ───────────────────────────────────────────────
function renderColleges(list) {
  const grid      = document.getElementById('collegesGrid');
  const noResults = document.getElementById('noResults');
  const count     = document.getElementById('resultCount');

  if (list.length === 0) {
    grid.innerHTML = '';
    noResults.classList.remove('hidden');
    count.textContent = 'No colleges found';
    return;
  }

  noResults.classList.add('hidden');
  count.textContent = `Showing ${list.length} college${list.length > 1 ? 's' : ''}`;

  grid.innerHTML = list.map(c => `
    <div class="college-card">
      <div class="college-card-header">
        <div class="college-logo">🏛️</div>
        <div class="college-card-title">
          <h3>${c.name}</h3>
          <div class="college-district">📍 ${capitalize(c.district)}, Tamil Nadu</div>
        </div>
      </div>

      <span class="college-type-badge type-${c.type}">${c.typeLabel}</span>

      <div class="college-courses">
        ${c.courses.map(course => `<span class="course-tag">${course}</span>`).join('')}
      </div>

      <div class="college-info-row">
        <span>📅 Est.</span>
        <strong>${c.established}</strong>
      </div>
      <div class="college-info-row">
        <span>🎓 Affiliated to</span>
        <strong>${c.affiliation}</strong>
      </div>
      <div class="college-info-row">
        <span>💰 Annual Fee</span>
        <strong style="color:#16a34a">${c.fee}</strong>
      </div>
      <div class="college-info-row">
        <span>📞 Contact</span>
        <strong>${c.contact}</strong>
      </div>
    </div>
  `).join('');
}

// ─── FILTER ───────────────────────────────────────────────
function filterColleges() {
  const district = document.getElementById('districtSelect').value;
  const course   = document.getElementById('courseSelect').value;
  const stream   = document.getElementById('streamSelect').value;
  const search   = document.getElementById('collegeSearch').value.toLowerCase();

  const filtered = colleges.filter(c => {
    const matchDistrict = district === 'all' || c.district === district;
    const matchCourse   = course   === 'all' || c.courses.some(
      co => co.toLowerCase().replace('.','') === course
    );
    const matchStream   = stream   === 'all' || c.streams.includes(stream);
    const matchSearch   = search   === ''    || c.name.toLowerCase().includes(search);
    return matchDistrict && matchCourse && matchStream && matchSearch;
  });

  renderColleges(filtered);
}

// ─── HELPER ───────────────────────────────────────────────
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ─── INIT ─────────────────────────────────────────────────
renderColleges(colleges);