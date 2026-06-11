const careers = [
  {
    id: 1,
    emoji: "💻",
    title: "Software Engineer",
    stream: "science",
    streamLabel: "🔬 Science",
    desc: "Build apps, websites, and software used by millions of people.",
    salary: "₹4–20 LPA",
    tagline: "Software Engineers design and build digital products. It is one of the fastest growing and highest paying careers in India today.",
    path: ["BSc CS / BCA / B.Tech CS", "Internships & projects", "Campus or off-campus placement"],
    skills: ["Problem Solving", "Coding (Python/Java)", "Logic", "Teamwork"],
    govt: { govt: "NIC, DRDO, ISRO, Govt IT depts", pvt: "TCS, Infosys, Wipro, Startups" },
    journey: [
      "Complete Class 12 Science (PCM or Computer Science)",
      "Join BCA or BSc Computer Science in a govt college",
      "Learn coding — Python, Java, or Web Development",
      "Build 2–3 projects and put them on GitHub",
      "Apply for internships in your 2nd or 3rd year",
      "Get placed via campus or apply online — starting salary ₹4–8 LPA"
    ]
  },
  {
    id: 2,
    emoji: "🩺",
    title: "Doctor (MBBS)",
    stream: "science",
    streamLabel: "🔬 Science",
    desc: "Diagnose and treat patients. One of the most respected careers.",
    salary: "₹6–25 LPA",
    tagline: "Doctors save lives and are highly respected in society. MBBS from a government medical college is one of the best investments in India.",
    path: ["Class 12 PCB", "NEET exam", "MBBS (5.5 years) in Govt Medical College"],
    skills: ["Biology", "Empathy", "Patience", "Decision Making"],
    govt: { govt: "Govt hospitals, PHC, AIIMS, ESI", pvt: "Private hospitals, clinics" },
    journey: [
      "Complete Class 12 with Biology, Chemistry, Physics",
      "Prepare for NEET entrance exam (takes 1–2 years of preparation)",
      "Get admission in Government Medical College (very low fees)",
      "Complete MBBS — 4.5 years study + 1 year internship",
      "Register with Medical Council and start practice",
      "Govt hospital doctor starts at ₹60,000–1,00,000/month"
    ]
  },
  {
    id: 3,
    emoji: "⚙️",
    title: "Mechanical Engineer",
    stream: "science",
    streamLabel: "🔬 Science",
    desc: "Design machines, vehicles, and industrial equipment.",
    salary: "₹3–12 LPA",
    tagline: "Mechanical Engineers work in manufacturing, automobiles, aerospace, and energy sectors — always in demand.",
    path: ["Class 12 PCM", "B.Tech Mechanical / Diploma", "Core engineering jobs"],
    skills: ["Physics", "Mathematics", "CAD Design", "Problem Solving"],
    govt: { govt: "BHEL, Railways, Defence, PWD", pvt: "Tata Motors, L&T, Bosch" },
    journey: [
      "Complete Class 12 with Physics, Chemistry, Maths",
      "Join B.Tech Mechanical Engineering (govt college fees: ₹20,000–50,000/yr)",
      "Learn AutoCAD and design software",
      "Do industrial internship in manufacturing company",
      "Apply to core companies or govt PSUs via GATE exam",
      "Starting salary ₹3–5 LPA, grows to ₹10–15 LPA with experience"
    ]
  },
  {
    id: 4,
    emoji: "🌾",
    title: "Agricultural Officer",
    stream: "science",
    streamLabel: "🔬 Science",
    desc: "Help farmers improve crop yield. High demand govt job.",
    salary: "₹3–8 LPA",
    tagline: "Agricultural Officers are government employees who guide farmers, distribute subsidies, and improve food production in rural areas.",
    path: ["Class 12 Biology / Science", "BSc Agriculture (4 years)", "TNPSC / State Agri exam"],
    skills: ["Biology", "Field Work", "Communication", "Problem Solving"],
    govt: { govt: "Agriculture Dept, NABARD, Banks", pvt: "Agri companies, NGOs" },
    journey: [
      "Complete Class 12 Science (Biology preferred)",
      "Join BSc Agriculture at govt agricultural college",
      "4-year program with practical farm training",
      "Appear for TNPSC Agricultural Officer exam",
      "Get posted as Agricultural Officer in your district",
      "Salary: ₹35,000–60,000/month + govt benefits"
    ]
  },
  {
    id: 5,
    emoji: "📊",
    title: "Chartered Accountant",
    stream: "commerce",
    streamLabel: "📊 Commerce",
    desc: "Manage finances, audit companies, and handle taxes.",
    salary: "₹6–30 LPA",
    tagline: "CA is one of the most prestigious and high-paying careers in India. You can practice independently or work with top companies.",
    path: ["Class 12 Commerce", "CA Foundation → Intermediate → Final", "3–4 years articleship"],
    skills: ["Accounting", "Taxation", "Maths", "Attention to Detail"],
    govt: { govt: "CAG, Income Tax Dept, PSU Finance", pvt: "Big 4 firms, MNCs, own practice" },
    journey: [
      "Complete Class 12 Commerce with good marks in Accountancy",
      "Register for CA Foundation exam with ICAI",
      "Clear Foundation → Intermediate → Final exams",
      "Complete 3 years of articleship (practical training)",
      "Get CA certificate — India's top finance qualification",
      "Starting salary ₹6–10 LPA, own practice can earn ₹30 LPA+"
    ]
  },
  {
    id: 6,
    emoji: "🏦",
    title: "Bank PO / Manager",
    stream: "commerce",
    streamLabel: "📊 Commerce",
    desc: "Work in India's banking system. Stable govt career with benefits.",
    salary: "₹4–12 LPA",
    tagline: "Bank PO is one of the most sought-after government jobs in India — stable income, great benefits, and career growth.",
    path: ["Any graduation (B.Com preferred)", "IBPS PO / SBI PO exam", "Training and posting"],
    skills: ["Maths", "English", "Reasoning", "Customer Service"],
    govt: { govt: "SBI, PNB, Canara Bank, RBI", pvt: "HDFC, ICICI, Axis Bank" },
    journey: [
      "Complete Class 12 Commerce",
      "Join B.Com or BBA in government college",
      "Start preparing for IBPS PO or SBI PO exam from 2nd year",
      "Clear Prelims → Mains → Interview rounds",
      "Get posting as Probationary Officer in a bank",
      "Starting salary ₹38,000–45,000/month + DA + HRA + benefits"
    ]
  },
  {
    id: 7,
    emoji: "💼",
    title: "HR Manager",
    stream: "commerce",
    streamLabel: "📊 Commerce",
    desc: "Manage people, hiring, and workplace culture in companies.",
    salary: "₹3–10 LPA",
    tagline: "HR Managers are the backbone of every organization — they hire talent, solve workplace problems, and build company culture.",
    path: ["Class 12 Commerce / Arts", "BBA / B.Com", "MBA HR (optional)"],
    skills: ["Communication", "Empathy", "Organisation", "Leadership"],
    govt: { govt: "Govt departments, PSUs, Railways HR", pvt: "All private companies" },
    journey: [
      "Complete Class 12 with any stream (Commerce preferred)",
      "Join BBA or B.Com in government college",
      "Focus on communication, Excel, and people skills",
      "Do internship in company HR department",
      "Apply for HR Executive roles after graduation",
      "Starting salary ₹2.5–4 LPA, grows with experience to ₹10 LPA+"
    ]
  },
  {
    id: 8,
    emoji: "⚖️",
    title: "Lawyer / Advocate",
    stream: "arts",
    streamLabel: "🎨 Arts",
    desc: "Represent clients in court. Fight for justice and rights.",
    salary: "₹3–25 LPA",
    tagline: "Lawyers argue cases in court, draft legal documents, and advise clients. Top lawyers in India earn in crores.",
    path: ["Class 12 Arts / any stream", "BA LLB (5 years) or LLB (3 years after graduation)", "Bar Council enrollment"],
    skills: ["Reading", "Argumentation", "Research", "Confidence"],
    govt: { govt: "Govt Pleader, Public Prosecutor, Judiciary", pvt: "Law firms, own practice, corporate" },
    journey: [
      "Complete Class 12 — any stream works for law",
      "Join BA LLB (5 year integrated) or BA then LLB (3 years)",
      "Government law college fees: ₹5,000–20,000/year",
      "Do internships at law firms or courts during study",
      "Enroll with Bar Council of Tamil Nadu after graduation",
      "Start as junior lawyer — income grows significantly after 5 years"
    ]
  },
  {
    id: 9,
    emoji: "📰",
    title: "Journalist",
    stream: "arts",
    streamLabel: "🎨 Arts",
    desc: "Report news, write stories, and inform the public.",
    salary: "₹2.5–10 LPA",
    tagline: "Journalists are the voice of the people — reporting truth, exposing corruption, and telling important stories through print, TV, or digital media.",
    path: ["Class 12 Arts", "BA Journalism / Mass Communication", "Internship at media house"],
    skills: ["Writing", "Curiosity", "Communication", "Research"],
    govt: { govt: "Doordarshan, AIR, PIB, Govt press", pvt: "The Hindu, Sun TV, Digital media" },
    journey: [
      "Complete Class 12 Arts stream",
      "Join BA Journalism & Mass Communication in govt college",
      "Start a blog or YouTube channel while studying",
      "Intern at a local newspaper or news channel",
      "Apply for reporter or content roles after graduation",
      "Starting salary ₹2.5–4 LPA, senior journalists earn ₹10 LPA+"
    ]
  },
  {
    id: 10,
    emoji: "🏛️",
    title: "IAS / IPS Officer",
    stream: "arts",
    streamLabel: "🎨 Arts",
    desc: "Serve the nation as a civil servant. Most prestigious govt career.",
    salary: "₹8–18 LPA",
    tagline: "IAS and IPS officers run the country — they make policy decisions, maintain law & order, and directly impact millions of lives.",
    path: ["Any graduation", "UPSC Civil Services exam (3 stages)", "Training at LBSNAA"],
    skills: ["General Knowledge", "Writing", "Leadership", "Decision Making"],
    govt: { govt: "District Collector, SP, Secretariat, Embassies", pvt: "N/A — purely govt role" },
    journey: [
      "Complete Class 12 — any stream (Arts is most common)",
      "Join any graduation — BA History / Political Science is popular",
      "Start preparing for UPSC from 2nd year of graduation",
      "Clear Prelims → Mains → Personality Test (Interview)",
      "Join IAS/IPS training at national academy (fully paid)",
      "Posted as Sub-Collector or ASP — salary + bungalow + car + power"
    ]
  },
  {
    id: 11,
    emoji: "👩‍🏫",
    title: "Teacher / Professor",
    stream: "arts",
    streamLabel: "🎨 Arts",
    desc: "Shape young minds. Noble and stable career with govt options.",
    salary: "₹3–10 LPA",
    tagline: "Teachers are the foundation of society. Government school and college teachers have excellent job security, benefits, and respect.",
    path: ["BA / BSc / B.Com", "B.Ed (Bachelor of Education)", "TET / SET / NET exam"],
    skills: ["Subject Knowledge", "Communication", "Patience", "Planning"],
    govt: { govt: "Govt schools, Govt colleges, Navodaya, KV", pvt: "Private schools, coaching centers" },
    journey: [
      "Complete Class 12 in your preferred stream",
      "Join BA / BSc / B.Com based on subject you want to teach",
      "Do B.Ed (2 years) — available in govt colleges",
      "Clear TET (Teacher Eligibility Test) for school teaching",
      "Clear SET / NET for college or university teaching",
      "Govt teacher salary: ₹35,000–70,000/month + all benefits"
    ]
  },
  {
    id: 12,
    emoji: "🎨",
    title: "Graphic Designer",
    stream: "arts",
    streamLabel: "🎨 Arts",
    desc: "Create visual content for brands, media, and digital platforms.",
    salary: "₹2.5–12 LPA",
    tagline: "Graphic Designers create logos, posters, websites, and ads. With digital India growing, design skills are in very high demand.",
    path: ["Class 12 Arts / any stream", "BFA / BA Visual Communication", "Build portfolio & freelance"],
    skills: ["Creativity", "Adobe Tools", "Typography", "Colour Theory"],
    govt: { govt: "NIFT, Govt media depts, Publishing", pvt: "Ad agencies, startups, freelance" },
    journey: [
      "Complete Class 12 — Arts stream preferred",
      "Join BFA or BA Visual Communication in govt college",
      "Learn Photoshop, Illustrator, Canva during college",
      "Build a portfolio of 10–15 design projects",
      "Start freelancing on Fiverr or Upwork while studying",
      "Full-time job starts at ₹2.5–4 LPA, freelancers can earn much more"
    ]
  }
];

// ─── STATE ────────────────────────────────────────────────
let activeStream = 'all';

// ─── RENDER ───────────────────────────────────────────────
function renderCareers(list) {
  const grid = document.getElementById('careersGrid');
  const noResults = document.getElementById('noResults');

  if (list.length === 0) {
    grid.innerHTML = '';
    noResults.classList.remove('hidden');
    return;
  }

  noResults.classList.add('hidden');
  grid.innerHTML = list.map(c => `
    <div class="career-card" onclick="openModal(${c.id})">
      <div class="career-card-emoji">${c.emoji}</div>
      <h3>${c.title}</h3>
      <span class="career-card-stream stream-${c.stream}">${c.streamLabel}</span>
      <p>${c.desc}</p>
      <div class="career-card-salary">💰 ${c.salary}</div>
    </div>
  `).join('');
}

// ─── FILTER ───────────────────────────────────────────────
function filterCareers() {
  const query = document.getElementById('careerSearch').value.toLowerCase();
  const filtered = careers.filter(c => {
    const matchStream = activeStream === 'all' || c.stream === activeStream;
    const matchSearch = c.title.toLowerCase().includes(query) ||
                        c.desc.toLowerCase().includes(query);
    return matchStream && matchSearch;
  });
  renderCareers(filtered);
}

function filterByStream(stream, btn) {
  activeStream = stream;
  document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  filterCareers();
}

// ─── MODAL ────────────────────────────────────────────────
function openModal(id) {
  const c = careers.find(x => x.id === id);
  if (!c) return;

  document.getElementById('modalEmoji').textContent   = c.emoji;
  document.getElementById('modalTitle').textContent   = c.title;
  document.getElementById('modalTagline').textContent = c.tagline;

  document.getElementById('modalPath').innerHTML =
    c.path.map(p => `<span class="modal-tag">${p}</span>`).join('');

  document.getElementById('modalSalary').innerHTML =
    `<span class="modal-tag green">Starting: ${c.salary}</span>`;

  document.getElementById('modalSkills').innerHTML =
    c.skills.map(s => `<span class="modal-tag orange">${s}</span>`).join('');

  document.getElementById('modalGovt').innerHTML =
    `<div style="font-size:0.85rem;color:#444;line-height:1.8">
      <strong>🏛 Govt:</strong> ${c.govt.govt}<br/>
      <strong>🏢 Private:</strong> ${c.govt.pvt}
     </div>`;

  document.getElementById('modalJourney').innerHTML =
    c.journey.map((step, i) => `
      <div class="journey-step">
        <div class="journey-step-num">${i + 1}</div>
        <div class="journey-step-text">${step}</div>
      </div>
    `).join('');

  document.getElementById('modalOverlay').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModalBtn() {
  document.getElementById('modalOverlay').classList.add('hidden');
  document.body.style.overflow = '';
}

function closeModal(e) {
  if (e.target.id === 'modalOverlay') closeModalBtn();
}

// ─── INIT ─────────────────────────────────────────────────
renderCareers(careers);