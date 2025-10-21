const questions = [
  {
    message: "مش فاهم ليش الكود ما بيشتغل، مع إني نسخته من StackOverflow حرفيًا ",
    options: ["طالب سنة أولى", "مبرمج محترف", "ذكاء اصطناعي"],
    answer: "طالب سنة أولى"
  },
  {
    message: "أنا لا أخطئ، فقط أُنتج سلوكًا غير متوقع ",
    options: ["ذكاء اصطناعي", "أستاذ جامعة", "مبرمج محترف"],
    answer: "ذكاء اصطناعي"
  },
  {
    message: "الكود مش غلط، الكمبيوتر هو الغلطان 💀",
    options: ["طالب سنة أولى","مبرمج متعب" , "أستاذ جامعة"],
    answer: "مبرمج متعب"
  },
  {
    message: "لو استخدمت recursion هون بتقلل الزمن من O(n²) إلى O(n log n)",
    options: [ "ذكاء اصطناعي", "طالب سنة أولى","مبرمج محترف"],
    answer: "مبرمج محترف"
  },
  {
    message: "هل جربت تعمل restart للجهاز؟ دايمًا بحل كل إشي.",
    options: ["طالب سنة أولى", "أستاذ جامعة", "مبرمج متعب"],
    answer: "طالب سنة أولى"
  },
  {
    message: "أنا ما بحل المشكلة، أنا بعرف ليش صارت ",
    options: ["مبرمج محترف","أستاذ جامعة" , "ذكاء اصطناعي"],
    answer: "أستاذ جامعة"
  },
  {
    message: "console.log('ليه الكود مش ماشي؟');",
    options: ["ذكاء اصطناعي", "مبرمج محترف","مبتدئ" ],
    answer: "مبتدئ"
  },
  {
    message: "من الناحية النظرية، الكود لازم يشتغل. من الناحية الواقعية... الله أعلم ",
    options: ["مبرمج متعب","أستاذ جامعة" , "طالب سنة أولى"],
    answer: "أستاذ جامعة"
  },
  {
    message: "أنا ما عندي أخطاء، عندي تجارب فيزيائية مع syntax ",
    options: ["ذكاء اصطناعي", "مبرمج متعب", "مبرمج محترف"],
    answer: "ذكاء اصطناعي"
  },
  {
    message: "الكود ما اشتغل؟ يمكن لازم أغير النغمة عشان يتحفز ",
    options: ["ذكاء اصطناعي", "طالب سنة أولى","مبرمج متعب" ],
    answer: "مبرمج متعب"
  }
];

let current = 0;
let score = 0;

const messageEl = document.getElementById("message");
const optionBtns = document.querySelectorAll(".option-btn");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("nextButton");

function loadQuestion() {
  let q = questions[current];
  messageEl.textContent = q.message;
  optionBtns.forEach((btn, i) => {
    btn.textContent = q.options[i];
    btn.disabled = false;
    btn.style.background = "#334155";
    btn.style.color = "white";
  });
  nextBtn.style.display = "none";
}

function chooseOption(i) {
  let q = questions[current];
  optionBtns.forEach(btn => (btn.disabled = true));

  if (q.options[i] === q.answer) {
    score++;
    scoreEl.textContent = score;
    optionBtns[i].style.background = "#22c55e";
  } else {
    optionBtns[i].style.background = "#ef4444";
    let correctIndex = q.options.indexOf(q.answer);
    optionBtns[correctIndex].style.background = "#22c55e";
  }

  nextBtn.style.display = "block";
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    endGame();
  }
}

function endGame() {
  messageEl.textContent = `🎉 خلصنا! نتيجتك ${score} من ${questions.length}`;
  document.querySelector(".options").style.display = "none";
  nextBtn.style.display = "none";
}

/* 🌓 تبديل الثيم */
const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    themeButton.textContent = "🌑 الوضع الليلي";
    localStorage.setItem("theme", "light");
  } else {
    themeButton.textContent = "🌙 الوضع الفاتح";
    localStorage.setItem("theme", "dark");
  }
});

/* حفظ آخر وضع */
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
  themeButton.textContent = "🌑 الوضع الليلي";
}

loadQuestion();
