// ===== BASIC ELEMENTS =====
const startBtn = document.getElementById("start-btn");
const gate = document.getElementById("desktop-gate");
const main = document.getElementById("main-content");
const bgMusic = document.getElementById("bg-music");

const line1 = document.getElementById("line1");
const line2 = document.getElementById("line2");
const line3 = document.getElementById("line3");
const listenBtn = document.getElementById("listen-btn");

const section1 = document.getElementById("section-1");
const section2 = document.getElementById("section-2");
const systemMsg = document.getElementById("system-msg");
const section3 = document.getElementById("section-3");
const systemLine = document.getElementById("system-line");
const proceedBtn = document.getElementById("proceed-btn");
const section4 = document.getElementById("section-4");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const finalMessage = document.getElementById("final-message");
const miniGameSection = document.getElementById("mini-game-section");
const finalQuestionSection = document.getElementById("final-question-section");
const hearts = document.querySelectorAll(".mini-heart");
const miniFeedback = document.getElementById("mini-feedback");

let heartClicks = 0;
let miniTimer = null;

function resetMiniGame(message) {
  heartClicks = 0;
  miniFeedback.textContent = message;
  hearts.forEach(h => h.classList.remove("clicked"));
}

hearts.forEach((heart) => {
  heart.addEventListener("click", () => {
    if (heart.classList.contains("clicked")) return;

    if (heartClicks === 0) {
      miniTimer = setTimeout(() => {
        resetMiniGame("Not that slow. Stupid!!");
      }, 2500);
    }

    heart.classList.add("clicked");
    heartClicks++;

    if (heartClicks === hearts.length) {
      clearTimeout(miniTimer);
      miniFeedback.textContent = "Unlocked 😌";

      setTimeout(() => {
        miniGameSection.classList.add("hidden");
        finalQuestionSection.classList.remove("hidden");
      }, 1200);
    }
  });
});


const fakeSystemSequence = [
    "Analyzing responses…",
    "Confidence level: dangerously high 😌",
    "Compatibility score recalculating…",
    "Result inconclusive.",
    "Manual confirmation required ❤️"
  ];
  

const systemLines = [
  "System note: she’s doing better than expected.",
  "Hmm… interesting choice. Logging emotional damage.",
  "Confidence detected 😌",
  "System update: heart rate slightly elevated."
];

// ===== DESKTOP CHECK =====
if (window.innerWidth < 1024) {
  startBtn.disabled = true;
  startBtn.innerText = "Use a laptop";
}

// ===== TYPEWRITER FUNCTION =====
function typeLine(element, text, speed = 60, callback) {
  let index = 0;
  element.textContent = "";

  function type() {
    if (index < text.length) {
      element.textContent += text.charAt(index);
      index++;
      setTimeout(type, speed);
    } else if (callback) {
      setTimeout(callback, 600);
    }
  }
  type();
}

// ===== START INTRO SEQUENCE =====
startBtn.addEventListener("click", () => {
  gate.classList.add("hidden");
  main.classList.remove("hidden");
  document.body.classList.add("heart-cursor");

  if (bgMusic) {
    bgMusic.volume = 0.15;
    bgMusic.play().catch(() => {});
  }

  typeLine(line1, "Hey.....", 150, () => {
    typeLine(
      line2,
      "You’re here because I wanted to ask you something…",
      45,
      () => {
        typeLine(
          line3,
          "…but doing it the normal way felt boring.So i am doing this way...I hope you like it. But first lets see how well you know me? or us?",
          45,
          () => {
            listenBtn.classList.remove("hidden");
          }
        );
      }
    );
  });
});

// ===== QUIZ ELEMENTS =====
const questionEl = document.getElementById("question");
const optionBtns = document.querySelectorAll(".option-btn");
const feedbackEl = document.getElementById("feedback");

let currentQuestion = 0;

// ===== QUIZ DATA =====
const quiz = [
  {
    question: "What’s my favorite time of the day?",
    options: ["Morning", "Night", "Anytime with you"],
    correct: 2,
    feedback: "Okay… that was smooth 😌"
  },
  {
    question: "What do I value the most?",
    options: ["Money","You", "Peace"],
    correct: 1,
    feedback: "You’re getting dangerously good at this ❤️"
  },
{
    question: "What’s my ideal date?",
    options: ["Dinner and a movie", "A walk in the park", "Just being with you"],
    correct: 2,
    feedback: "You really know me well 😌"
  },
  {
    question: "What do I subconsciously smile at?",
    options: ["Old photos.(which we don't have)", "Certain messages 💌", "Random memes.... which i don't check out on regular basis(P.S- im soryy for that)"],
    correct: 1,
    feedback: "Bingo! You nailed it ❤️"
  },
  {
    question: "What do I want to protect the most??",
    options: ["My time? maybe because i'm old?","My heart? maybe because it's fragile?","You? maybe because you're precious?"],
    correct: 2,
    feedback: "Exactly! You’re right on point."
  },
  {
    question: "what part do i like the most??",
    options: ["eyes", "smile", "nails"],
    correct: 1,
    feedback: "Nails? idk why it's even an option but you got it right! I love your smile ❤️"
  },
  {
    question: "How annoying you are when you’re bored??",
    options: ["1 percent", "50 percent", "100 percent"],
    correct: 2,
    feedback: "well 100 looks like a small number here but you know the truth 😌"
  },
  {
    question: "What's greatest betrayal in the history of mankind?",
    options: ["The Trojan Horse", "Judas Iscariot", "Not taking me ahh shower with you and not giving boobies access? how dare you!"],
    correct: 2,
    feedback: "Hehe, you got it! That’s the ultimate betrayal."
  },
  {
    question: "what you told me before giving 'head'?",
    options: ["idk how to do it", "that's what you want me to do?", "**nothing, complete silence**"],
    correct: 0,
    feedback: "well someone remembered that moment really well."
  },
  {
    question: "What’s something I can’t resist?",
    options: ["Your lips", "Tits?", "Your body(including your lips and tits :P)"],
    correct: 2,
    feedback: "Bingo! You nailed it ❤️"
  },
  {
    question: "Do you know i love you right?",
    options:["yes","yes!I do","Yes Master"],
    correct:2,
    feedback:"I hope you remember the master"
  }
];

// ===== LOAD QUESTION =====
systemMsg.classList.add("hidden");
function loadQuestion() {
    const q = quiz[currentQuestion];
    questionEl.textContent = q.question;
    feedbackEl.textContent = "";
    feedbackEl.style.opacity = 0;
    systemMsg.classList.add("hidden");
  
    optionBtns.forEach((btn, i) => {
      btn.disabled = false;
      btn.textContent = q.options[i];
      btn.onclick = () => handleAnswer(i);
    });
  }
  
  

  function handleAnswer(index) {
    const q = quiz[currentQuestion]; // ✅ FIXED
  
    // WRONG ANSWER
    if (index !== q.correct) {
      feedbackEl.textContent = "Hmm… think again 🔪";
      feedbackEl.style.opacity = 1;
      return; // ⛔ stop here
    }
  
    // CORRECT ANSWER
    feedbackEl.textContent = q.feedback;
    feedbackEl.style.opacity = 1;
  
    systemMsg.textContent =
      systemLines[Math.floor(Math.random() * systemLines.length)];
    systemMsg.classList.remove("hidden");
  
    setTimeout(() => {
      systemMsg.classList.add("hidden");
      feedbackEl.style.opacity = 0;
      currentQuestion++;
  
      if (currentQuestion < quiz.length) {
        loadQuestion();
      } else {
        endQuiz();
      }
    }, 4500);
  }
  
  let sysIndex = 0;

function playSystemSequence() {
  if (sysIndex < fakeSystemSequence.length) {
    typeLine(systemLine, fakeSystemSequence[sysIndex], 45, () => {
      sysIndex++;
      setTimeout(playSystemSequence, 700);
    });
  } else {
    proceedBtn.classList.remove("hidden");
  }
}

  
  
  
  
// ===== END QUIZ =====
function endQuiz() {
    section2.classList.add("hidden");
    section3.classList.remove("hidden");
    sysIndex = 0;
    playSystemSequence();
  }
  

// ===== MOVE TO QUIZ =====
listenBtn.addEventListener("click", () => {
  section1.classList.add("hidden");
  section2.classList.remove("hidden");
  loadQuestion();
});

proceedBtn.addEventListener("click", () => {
    section3.classList.add("hidden");
    section4.classList.remove("hidden");
  });
  
  proceedBtn.addEventListener("click", () => {
    section3.classList.add("hidden");
    miniGameSection.classList.remove("hidden");
  });
  

  noBtn.addEventListener("mouseenter", () => {
    const padding = 100; // keeps button on screen
  
    const maxX = window.innerWidth - noBtn.offsetWidth - padding;
    const maxY = window.innerHeight - noBtn.offsetHeight - padding;
  
    const randomX = Math.random() * maxX + padding / 2;
    const randomY = Math.random() * maxY + padding / 2;
  
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
  });
  
  // Still block clicks
  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
  });
  
  
  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
  });

  yesBtn.addEventListener("click", () => {
    document.querySelector(".final-buttons").classList.add("hidden");
    finalMessage.classList.remove("hidden");
  });
  