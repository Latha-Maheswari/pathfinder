// ─── KNOWLEDGE BASE ───────────────────────────────────────
const knowledge = [
  // STREAM AFTER CLASS 10
  {
    keywords: ['stream', 'class 10', 'after 10', 'which stream', '10th'],
    answer: `After Class 10 you have 3 stream options:

**🔬 Science** — Choose if you love Maths, Physics, Biology, or Computers. Leads to Engineering, Medicine, IT careers.

**📊 Commerce** — Choose if you like Business, Accounts, Economics. Leads to CA, Banking, MBA careers.

**🎨 Arts** — Choose if you like History, Languages, Drawing, or Social work. Leads to IAS, Law, Teaching, Journalism careers.

👉 My advice: Choose based on what subjects you ENJOY, not what others say. Want me to help you find your stream? Take our quiz!`
  },

  // SCIENCE STREAM
  {
    keywords: ['science stream', 'pcm', 'pcb', 'science after 10', 'science subjects'],
    answer: `**🔬 Science Stream** has two groups:

**PCM Group** (Physics, Chemistry, Maths)
→ Best for: Engineering, IT, Architecture, Pilot
→ Entrance: JEE, TNEA

**PCB Group** (Physics, Chemistry, Biology)
→ Best for: Doctor, Pharmacist, Nurse, Agriculture
→ Entrance: NEET

**Computer Science** can be added in both groups.

Difficulty: High — but very rewarding careers await! 💪`
  },

  // COMMERCE STREAM
  {
    keywords: ['commerce stream', 'commerce after 10', 'commerce subjects', 'accountancy'],
    answer: `**📊 Commerce Stream** subjects:

- Accountancy
- Business Studies  
- Economics
- Maths (optional)
- Computer Science (optional)

**Best careers from Commerce:**
→ Chartered Accountant (CA)
→ Bank PO / Manager
→ Entrepreneur
→ HR Manager
→ Financial Analyst

Commerce without Maths is also fine — still opens BBA, B.Com, CA Foundation. 👍`
  },

  // ARTS STREAM
  {
    keywords: ['arts stream', 'arts after 10', 'humanities', 'arts subjects', 'arts no scope', 'arts future'],
    answer: `**🎨 Arts / Humanities Stream** — highly underrated!

**Subjects:** History, Political Science, Geography, Sociology, Languages, Economics

**Top careers from Arts:**
→ IAS / IPS Officer (most toppers are Arts students!)
→ Lawyer / Judge
→ Journalist / Writer
→ Teacher / Professor
→ Graphic Designer
→ Social Worker

**Myth busted:** Arts has the HIGHEST number of government job opportunities. Don't let anyone tell you Arts has no future! 💪`
  },

  // BCA
  {
    keywords: ['bca', 'bachelor of computer', 'computer applications'],
    answer: `**💻 BCA — Bachelor of Computer Applications**

- Duration: 3 Years
- Eligibility: Class 12 (any stream with Maths)
- Govt College Fee: ₹5,000–15,000/year

**What you learn:** Programming, Web Development, Database, Networking

**Jobs after BCA:**
→ Software Developer: ₹3–8 LPA
→ Web Developer: ₹2.5–6 LPA
→ IT Support: ₹2–4 LPA
→ Can do MCA after BCA for higher salary

**BCA vs B.Tech:** BCA is shorter, cheaper, and available in govt colleges. B.Tech needs JEE and is 4 years. Both lead to IT jobs! 👍`
  },

  // BCOM
  {
    keywords: ['bcom', 'b.com', 'bachelor of commerce', 'commerce degree'],
    answer: `**📒 B.Com — Bachelor of Commerce**

- Duration: 3 Years
- Eligibility: Class 12 Commerce (or Science/Arts with Economics)
- Govt College Fee: ₹3,000–10,000/year

**What you learn:** Accounting, Taxation, Business Law, Finance

**Jobs after B.Com:**
→ Bank Clerk / PO (very popular!)
→ Accountant: ₹2.5–5 LPA
→ Tax Consultant
→ CA (if you clear ICAI exams)

**After B.Com:** Do MBA or CA for salary jump to ₹8–20 LPA 🚀`
  },
{
  keywords: ['your keyword', 'another keyword'],
  answer: `Your answer here`
},
  // BA
  {
    keywords: ['ba', 'bachelor of arts', 'arts degree', 'ba history', 'ba english', 'ba tamil'],
    answer: `**📜 BA — Bachelor of Arts**

- Duration: 3 Years
- Eligibility: Class 12 Arts / any stream
- Govt College Fee: ₹2,000–8,000/year

**Popular BA subjects:**
→ BA History → Best for UPSC/TNPSC
→ BA English → Writing, Teaching, Media
→ BA Tamil → Teaching, Translation
→ BA Political Science → IAS, Law, Journalism
→ BA Journalism → Reporter, Content Creator

**Government jobs after BA:** IAS, IPS, TNPSC Group 1/2/4, Bank PO, Teacher 🏛️`
  },

  // BSC
  {
    keywords: ['bsc', 'b.sc', 'bachelor of science', 'bsc maths', 'bsc physics', 'bsc chemistry', 'bsc biology'],
    answer: `**⚗️ BSc — Bachelor of Science**

- Duration: 3 Years
- Eligibility: Class 12 Science
- Govt College Fee: ₹3,000–10,000/year

**Popular BSc subjects:**
→ BSc Maths → Data Science, Banking, Teaching
→ BSc Physics → Research, Defence, Teaching
→ BSc Chemistry → Pharma, Lab, Research
→ BSc Biology → Healthcare, Agriculture, Teaching
→ BSc Computer Science → IT, Software

**After BSc:** MSc or do govt exams like TNPSC, SSC, Bank PO 🎓`
  },

  // BBA
  {
    keywords: ['bba', 'bachelor of business', 'business administration'],
    answer: `**🏢 BBA — Bachelor of Business Administration**

- Duration: 3 Years
- Eligibility: Class 12 any stream
- Govt College Fee: ₹5,000–15,000/year

**What you learn:** Management, Marketing, HR, Finance, Entrepreneurship

**Jobs after BBA:**
→ Business Manager: ₹3–6 LPA
→ HR Executive: ₹2.5–5 LPA
→ Marketing Executive: ₹3–6 LPA
→ Start your own business!

**After BBA:** Do MBA for salary of ₹8–20 LPA 🚀`
  },

  // IAS IPS
  {
    keywords: ['ias', 'ips', 'civil service', 'upsc', 'collector', 'civil servant'],
    answer: `**🏛️ How to become IAS / IPS Officer**

**Step by step:**
1. Complete Class 12 (any stream — Arts most popular)
2. Do any graduation — BA History/Political Science is common
3. Start UPSC preparation from 2nd year of college
4. Clear 3 stages: Prelims → Mains → Interview
5. Join training at national academy (fully paid by govt)
6. Get posted as Sub-Collector or ASP

**Salary:** ₹56,000–2,50,000/month + bungalow + car + allowances

**Key tip:** Government college degree is perfectly fine for UPSC. Many IAS officers studied in govt colleges! 💪`
  },

  // BANK JOB
  {
    keywords: ['bank', 'bank job', 'bank po', 'ibps', 'sbi', 'bank exam', 'banking career'],
    answer: `**🏦 Bank Jobs — Complete Guide**

**Popular exams:**
→ IBPS PO — for all public sector banks
→ SBI PO — for State Bank of India
→ IBPS Clerk — easier, good starting point
→ RBI Grade B — premium banking job

**Eligibility:** Any graduation (B.Com, BA, BSc, BCA all work!)

**Salary:**
→ Bank Clerk: ₹22,000–29,000/month
→ Bank PO: ₹38,000–45,000/month + DA + HRA
→ Bank Manager: ₹60,000–90,000/month

**Preparation:** Start from 2nd year of college. Focus on Maths, Reasoning, English. 

You do NOT need a private college degree. Govt college B.Com or BA works perfectly! ✅`
  },

  // DOCTOR
  {
    keywords: ['doctor', 'mbbs', 'neet', 'medical', 'medicine'],
    answer: `**🩺 How to become a Doctor (MBBS)**

**Path:**
1. Class 12 with PCB (Physics, Chemistry, Biology)
2. Prepare for NEET exam (very competitive)
3. Get admission in Government Medical College
4. MBBS = 4.5 years study + 1 year internship
5. Register with Medical Council

**Government Medical College Fee:** ₹10,000–50,000/year (vs Private: ₹5–20 Lakhs/year!)

**Salary after MBBS:**
→ Govt Hospital Doctor: ₹60,000–1,20,000/month
→ Private Hospital: ₹50,000–2,00,000/month

**Key tip:** Focus hard on Biology and Chemistry from Class 11. Start NEET prep early! 💊`
  },

  // SOFTWARE ENGINEER
  {
    keywords: ['software', 'software engineer', 'it job', 'programming', 'coding', 'developer'],
    answer: `**💻 How to become a Software Engineer**

**Two paths from Tamil Nadu govt colleges:**

**Path 1 — BCA (3 years)**
→ Available in most govt colleges
→ Fee: ₹5,000–15,000/year
→ Learn: Python, Java, Web Development
→ Jobs: ₹3–8 LPA starting

**Path 2 — B.Tech CS (4 years)**
→ Govt engineering colleges (Anna University)
→ Fee: ₹20,000–50,000/year
→ Higher starting salary: ₹4–10 LPA

**What to learn during college:**
→ Python or Java (start now, free on YouTube!)
→ Build 3–4 projects
→ Put on GitHub
→ Apply to TCS, Infosys, Wipro campus drives 🚀`
  },

  // TEACHER
  {
    keywords: ['teacher', 'teaching', 'bed', 'tet', 'professor', 'teaching job'],
    answer: `**👩‍🏫 How to become a Teacher**

**For School Teacher:**
1. Complete any graduation (BA/BSc/B.Com)
2. Do B.Ed — 2 years (available in govt colleges)
3. Clear TET (Teacher Eligibility Test)
4. Apply for govt school teacher vacancy

**For College Professor:**
1. Complete graduation + post graduation (MA/MSc/MCom)
2. Clear SET or NET exam
3. Apply for lecturer posts

**Govt Teacher Salary:**
→ Primary Teacher: ₹35,000–45,000/month
→ High School Teacher: ₹45,000–60,000/month
→ College Lecturer: ₹55,000–80,000/month

All with pension, job security, and holidays! 🏫`
  },

  // LAWYER
  {
    keywords: ['lawyer', 'advocate', 'law', 'llb', 'legal'],
    answer: `**⚖️ How to become a Lawyer**

**Two paths:**

**Path 1 — BA LLB (5 years integrated)**
→ After Class 12 directly
→ Govt law college fee: ₹5,000–20,000/year
→ Best option!

**Path 2 — LLB (3 years)**
→ After any graduation
→ Do BA/B.Com first, then join LLB

**After LLB:**
→ Enroll with Bar Council of Tamil Nadu
→ Do junior practice under senior lawyer (2–3 years)
→ Build your own practice

**Salary:**
→ Junior Lawyer: ₹15,000–30,000/month
→ After 5 years: ₹50,000–2,00,000/month
→ Senior Advocates: Crores per year! ⚖️`
  },

  // GOVERNMENT COLLEGES COIMBATORE
  {
    keywords: ['coimbatore college', 'college in coimbatore', 'govt college coimbatore'],
    answer: `**🏛️ Government Colleges in Coimbatore**

**1. Government Arts College Coimbatore**
→ Courses: BA, BSc, B.Com
→ Fee: ₹2,000–6,000/year
→ Affiliated: Bharathiar University
→ Contact: 0422-2432353

**2. PSG College of Arts & Science**
→ Courses: BA, BSc, B.Com, BCA, BBA
→ Fee: ₹8,000–20,000/year
→ Autonomous Aided College
→ Contact: 0422-4344000

**For more colleges by district, visit our College Finder page! 👉**`
  },

  // SCHOLARSHIP
  {
    keywords: ['scholarship', 'free education', 'fees help', 'financial help', 'money for college'],
    answer: `**🎓 Scholarships for Tamil Nadu Students**

**1. TN Govt Post Matric Scholarship**
→ For: SC/ST students
→ Amount: Full fees + ₹1,200–2,400/month
→ Apply: tnscholarships.gov.in

**2. BC/MBC Scholarship**
→ For: BC/MBC/OBC students
→ Amount: Partial fees + stipend
→ Apply: tnscholarships.gov.in

**3. National Scholarship Portal**
→ For: Minority/SC/ST students
→ Amount: Up to ₹25,000/year
→ Apply: scholarships.gov.in

**4. Free Education for Girls**
→ For: All girl students in TN govt colleges
→ Amount: Full tuition fee waiver
→ Automatic — no application needed! ✅

**Apply early** — deadlines are usually August–September after admission.`
  },

  // TNPSC
  {
    keywords: ['tnpsc', 'group 1', 'group 2', 'group 4', 'state government job', 'govt job tamil nadu'],
    answer: `**🏛️ TNPSC — Tamil Nadu Government Jobs**

**TNPSC Group 4** (easiest entry level)
→ Eligibility: Any graduation
→ Posts: Clerk, Junior Assistant, Typist
→ Salary: ₹19,500–62,000/month

**TNPSC Group 2**
→ Eligibility: Any graduation
→ Posts: Sub-Registrar, Revenue Inspector
→ Salary: ₹36,400–1,14,800/month

**TNPSC Group 1** (most prestigious)
→ Eligibility: Any graduation
→ Posts: Deputy Collector, DSP
→ Salary: ₹56,100–1,77,500/month

**Key point:** ANY graduation from a government college qualifies you for all TNPSC exams. Degree college name does NOT matter! 💪`
  },

  // SALARY
  {
    keywords: ['salary', 'income', 'how much earn', 'pay', 'wages'],
    answer: `**💰 Salary Guide After Graduation**

| Career | Starting Salary |
|--------|----------------|
| Software Engineer | ₹3–8 LPA |
| Bank PO | ₹38,000/month |
| Govt Teacher | ₹35,000/month |
| TNPSC Officer | ₹36,000–56,000/month |
| CA | ₹6–10 LPA |
| Doctor (Govt) | ₹60,000/month |
| Lawyer (after 5 yrs) | ₹50,000+/month |
| IAS Officer | ₹56,000+/month |

**Bottom line:** Graduation from a govt college opens doors to all of these. 

The cheapest investment with the highest return! 🚀`
  },

  // DROPOUT / NOT WORTH IT
  {
    keywords: ['worth it', 'dropout', 'not study', 'waste of time', 'skip college', 'no need degree'],
    answer: `I completely understand this doubt — many students feel this way. Let me be honest with you.

**Without graduation:**
→ Only factory/daily wage jobs available
→ No eligibility for any government exam
→ Salary stuck at ₹8,000–15,000/month forever

**With graduation (govt college — very low cost):**
→ Bank jobs, govt jobs, IT jobs all open up
→ Salary jumps to ₹25,000–60,000/month
→ UPSC, TNPSC, Bank PO all become possible

**The investment:**
→ 3 years of time
→ ₹10,000–30,000 total fees (less than a smartphone!)

**The return:**
→ 30+ years of higher salary
→ Pension, job security, respect

Please don't give up. The path is affordable and worth every step. 💙`
  },

  // PARENTS PRESSURE
  {
    keywords: ['parents', 'pressure', 'forced', 'family pressure', 'parents want', 'forced to take'],
    answer: `This is one of the most common problems students face. You are not alone.

**My honest advice:**

First — talk to your parents calmly. Show them this:
→ Arts students become IAS officers
→ Commerce students become CAs earning ₹30 LPA
→ Science without Maths (PCB) leads to Medicine

**If they want Science but you love Arts:**
→ Show them real salary data
→ Tell them IAS/IPS officers mostly studied Arts
→ Ask them to take the PathFinder quiz together

**If nothing works:**
→ Talk to your school counselor
→ Show parents the Parent Corner page on our website

Remember: **You will work in this field for 30–40 years.** Choosing based on your interest leads to better results, better income, and a happier life. 💙`
  },

  // GREETING
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'vanakkam', 'namaste'],
    answer: `Hello! 👋 Welcome to PathFinder Mentor!

I can help you with:
→ 🎯 Choosing stream after Class 10
→ 🎓 Finding the right degree after Class 12
→ 💼 Exploring careers and salaries
→ 🏛️ Finding government colleges near you
→ 📋 Scholarship information
→ 💰 Understanding fees and costs

**What would you like to know? Just ask me anything!**`
  },

  // THANK YOU
  {
    keywords: ['thank', 'thanks', 'helpful', 'good', 'great'],
    answer: `You're welcome! 😊 

Feel free to ask anything else. I'm here to help you make the best decision for your future.

Remember — the right path is the one that matches YOUR interests, not someone else's expectations. You've got this! 💪`
  }
];

// ─── DEFAULT RESPONSE ─────────────────────────────────────
const defaultResponse = `I'm not sure about that specific question, but I can help you with:

→ **Streams** — Science, Commerce, Arts after Class 10
→ **Degrees** — BCA, B.Com, BA, BSc, BBA after Class 12
→ **Careers** — Doctor, Engineer, Lawyer, Teacher, IAS, Bank PO
→ **Colleges** — Government colleges in Tamil Nadu
→ **Scholarships** — Free education schemes
→ **Fees** — Govt vs Private college costs

Try asking something like:
- "Which stream should I choose after Class 10?"
- "How to become a bank officer?"
- "What is BCA course?"
- "Scholarships for Tamil Nadu students"`;

// ─── STATE ────────────────────────────────────────────────
let conversationHistory = [];
let isLoading = false;

// ─── FIND ANSWER ─────────────────────────────────────────
function findAnswer(input) {
  const text = input.toLowerCase();
  for (const item of knowledge) {
    for (const keyword of item.keywords) {
      if (text.includes(keyword)) {
        return item.answer;
      }
    }
  }
  return defaultResponse;
}

// ─── SEND MESSAGE ─────────────────────────────────────────
async function sendMessage() {
  const input = document.getElementById('chatInput');
  const text  = input.value.trim();
  if (!text || isLoading) return;

  addMessage(text, 'user');
  input.value = '';
  input.style.height = 'auto';

  setLoading(true);

  // Simulate typing delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const reply = findAnswer(text);
  addMessage(reply, 'bot');
  setLoading(false);
}

// ─── ADD MESSAGE ──────────────────────────────────────────
function addMessage(text, sender) {
  const container = document.getElementById('chatMessages');

  const wrapper = document.createElement('div');
  wrapper.className = `message ${sender === 'bot' ? 'bot-message' : 'user-message'}`;

  const avatar = document.createElement('div');
  avatar.className = 'message-avatar';
  avatar.textContent = sender === 'bot' ? '🎓' : '👤';

  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  bubble.innerHTML = formatMessage(text);

  wrapper.appendChild(avatar);
  wrapper.appendChild(bubble);
  container.appendChild(wrapper);
  container.scrollTop = container.scrollHeight;
}

// ─── FORMAT MESSAGE ───────────────────────────────────────
function formatMessage(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/→/g, '<span style="color:#2563eb">→</span>')
    .split('\n')
    .filter(line => line.trim() !== '')
    .map(line => `<p>${line}</p>`)
    .join('');
}

// ─── SUGGESTED QUESTION ──────────────────────────────────
function askSuggested(question) {
  const input = document.getElementById('chatInput');
  input.value = question;
  sendMessage();
}

// ─── CLEAR CHAT ───────────────────────────────────────────
function clearChat() {
  const container = document.getElementById('chatMessages');
  container.innerHTML = `
    <div class="message bot-message">
      <div class="message-avatar">🎓</div>
      <div class="message-bubble">
        <p>Chat cleared! How can I help you today? 😊</p>
      </div>
    </div>`;
}

// ─── LOADING ──────────────────────────────────────────────
function setLoading(state) {
  isLoading = state;
  document.getElementById('typingIndicator').classList.toggle('hidden', !state);
  document.getElementById('sendBtn').disabled = state;
  const container = document.getElementById('chatMessages');
  container.scrollTop = container.scrollHeight;
}

// ─── KEYBOARD ─────────────────────────────────────────────
function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

// ─── AUTO RESIZE ──────────────────────────────────────────
function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}