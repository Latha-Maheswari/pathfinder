// ─── TIMER ────────────────────────────────────────────────
let timerInterval = null;
let timeLeft = 120; // 2 minutes in seconds

 function startTimer() {
  timeLeft = 120;

  timerInterval = setInterval(() => {
    timeLeft--;
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    const timer = document.getElementById('quizTimer');

    if (timer) {
      timer.textContent = `⏱ ${mins}:${secs.toString().padStart(2, '0')}`;
      if (timeLeft <= 30) {
        timer.classList.add('danger');
      }
    }

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      showResult();
    }
  }, 1000);
}
function stopTimer() {
  clearInterval(timerInterval);
}// ─── QUESTIONS ───────────────────────────────────────────
const questions = [
  {
    question: "You see a broken machine in your school lab. What do you do?",
    options: [
      { text: "Try to fix it and understand how it works", type: "science" },
      { text: "Think about how much it cost and who is responsible", type: "commerce" },
      { text: "Write about the incident for the school magazine", type: "arts" },
      { text: "Organize students to report it to the right person", type: "arts" }
    ]
  },
  {
    question: "Your school is organizing a big event. You volunteer for:",
    options: [
      { text: "Setting up the technical equipment and lights", type: "science" },
      { text: "Managing the budget and ticket sales", type: "commerce" },
      { text: "Designing the banners and decorations", type: "arts" },
      { text: "Writing and hosting the event script", type: "arts" }
    ]
  },
  {
    question: "On a free Sunday, you would most enjoy:",
    options: [
      { text: "Building or experimenting with something new", type: "science" },
      { text: "Watching videos about business or investing", type: "commerce" },
      { text: "Drawing, painting, or writing stories", type: "arts" },
      { text: "Reading about history, politics or society", type: "arts" }
    ]
  },
  {
    question: "A friend asks you to help them. You are best at:",
    options: [
      { text: "Solving their technical or logical problem", type: "science" },
      { text: "Helping them plan their budget or business idea", type: "commerce" },
      { text: "Helping them express their feelings or ideas", type: "arts" },
      { text: "Explaining a complex topic in a simple way", type: "arts" }
    ]
  },
  {
    question: "Which subject do you look forward to the most in school?",
    options: [
      { text: "Maths or Physics or Chemistry", type: "science" },
      { text: "Economics or Business Studies", type: "commerce" },
      { text: "History, Political Science or Languages", type: "arts" },
      { text: "Biology or Environmental Science", type: "science" }
    ]
  },
  {
    question: "You want to solve a big problem in society. How?",
    options: [
      { text: "Invent new technology or medicine", type: "science" },
      { text: "Start a business that creates jobs", type: "commerce" },
      { text: "Use art, writing or media to spread awareness", type: "arts" },
      { text: "Work in government or social service", type: "arts" }
    ]
  },
  {
    question: "What kind of job excites you the most?",
    options: [
      { text: "Engineer, Doctor, Scientist or IT professional", type: "science" },
      { text: "CA, Banker, Entrepreneur or HR Manager", type: "commerce" },
      { text: "Teacher, Lawyer, Journalist or Designer", type: "arts" },
      { text: "I am not sure yet, still exploring", type: "neutral" }
    ]
  },
  {
    question: "When you read a newspaper, what do you read first?",
    options: [
      { text: "Science and technology news", type: "science" },
      { text: "Business, economy and market news", type: "commerce" },
      { text: "Politics, sports or entertainment", type: "arts" },
      { text: "I don't read newspapers often", type: "neutral" }
    ]
  }
];

// ─── RESULTS ─────────────────────────────────────────────
const results = {
  science: {
    emoji: "🔬",
    title: "You are a Natural Explorer!",
    desc: "You love understanding how things work. You are curious, logical, and enjoy solving problems. Science stream is a great fit for you — it opens doors to some of the most exciting and well-paying careers.",
    streams: ["Science (PCM)", "Science (PCB)", "Science (Computer)"],
    careers: ["Engineer", "Doctor", "Data Scientist", "Researcher", "Pilot", "Software Developer"],
    degrees: ["B.Tech / BE", "MBBS / BDS", "BSc Physics/Chemistry", "BCA", "B.Pharm"]
  },
  commerce: {
    emoji: "📊",
    title: "You are a Natural Leader!",
    desc: "You think practically, understand money, and love the idea of building something. Commerce stream suits you perfectly — it leads to powerful careers in business, finance, and management.",
    streams: ["Commerce with Maths", "Commerce without Maths", "Business Studies"],
    careers: ["CA / CMA", "Banker", "Entrepreneur", "HR Manager", "Financial Analyst", "Marketing Manager"],
    degrees: ["B.Com", "BBA", "BBM", "CA Foundation", "BA Economics"]
  },
  arts: {
    emoji: "🎨",
    title: "You are a Natural Creator!",
    desc: "You are expressive, empathetic, and have a wide range of interests. Arts stream gives you the freedom to choose from hundreds of careers in law, media, design, teaching, and social work.",
    streams: ["Arts / Humanities", "Fine Arts", "Vocational Arts"],
    careers: ["Lawyer", "Journalist", "Teacher", "Graphic Designer", "Social Worker", "Civil Servant (IAS/IPS)"],
    degrees: ["BA History/Political Science", "BA English", "BFA", "BSW", "BA Journalism", "LLB"]
  },
  neutral: {
    emoji: "🌟",
    title: "You are a Curious Explorer!",
    desc: "You have broad interests and haven't decided yet — and that is completely okay! Let's explore all the options and find what truly excites you.",
    streams: ["Science", "Commerce", "Arts"],
    careers: ["Many options available across all streams!"],
    degrees: ["BA", "B.Com", "BSc", "BCA", "BBA"]
  }
};

// ─── QUIZ STATE ───────────────────────────────────────────
let currentQuestion = 0;
let scores = { science: 0, commerce: 0, arts: 0, neutral: 0 };

// ─── FUNCTIONS ────────────────────────────────────────────
function startQuiz() {
  showScreen('screen-question');
  loadQuestion();
  startTimer();
}

function loadQuestion() {
  const q = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  document.getElementById('progressFill').style.width = progress + '%';
  document.getElementById('progressText').textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;
  document.getElementById('questionText').textContent = q.question;

  const container = document.getElementById('optionsContainer');
  container.innerHTML = '';

  q.options.forEach((opt, index) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt.text;
    btn.onclick = () => selectOption(btn, opt.type, index);
    container.appendChild(btn);
  });
}

function selectOption(btn, type, index) {
  // highlight selection briefly
  document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');

  // score
  scores[type]++;

  // next question after short delay
  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      loadQuestion();
    } else {
      showResult();
    }
  }, 400);
}

function showResult() {
   stopTimer();
  // find top score
  const top = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
  const result = results[top];

  document.getElementById('resultEmoji').textContent = result.emoji;
  document.getElementById('resultTitle').textContent = result.title;
  document.getElementById('resultDesc').textContent = result.desc;

  // streams
  document.getElementById('resultStreams').innerHTML =
    result.streams.map(s => `<span class="result-tag">${s}</span>`).join('');

  // careers
  document.getElementById('resultCareers').innerHTML =
    result.careers.map(c => `<span class="result-tag green">${c}</span>`).join('');

  // degrees
  document.getElementById('resultDegrees').innerHTML =
    result.degrees.map(d => `<span class="result-tag purple">${d}</span>`).join('');

  showScreen('screen-result');
}

 function restartQuiz() {
  currentQuestion = 0;
  scores = { science: 0, commerce: 0, arts: 0, neutral: 0 };
  stopTimer();
  const timer = document.getElementById('quizTimer');
  if (timer) {
    timer.textContent = '⏱ 2:00';
    timer.classList.remove('danger');
  }
  showScreen('screen-intro');
}

function showScreen(id) {
  document.querySelectorAll('.quiz-screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}