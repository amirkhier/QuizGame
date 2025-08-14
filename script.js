// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-contianer");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-question");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

// Quiz questions
const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];
// Quiz State vars
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;
totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listners
startButton.addEventListener("click",startQuiz)
restartButton.addEventListener("click",restartQuiz);

function startQuiz(){
  // Reset Varibles
  currentQuestionIndex = 0;
  scoreSpan.textContent = 0;
  score = 0;
  
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

 showQuestion();

}
function showQuestion(){
  answersDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";
  questionText.textContent = currentQuestion.question;
  
  // todo exlplain 
  answersContainer.innerHTML = "";
    // way no.1
  for (let i = 0 ; i < currentQuestion.answers.length ; i++){
    let answerElement = document.createElement("p");
    answerElement.textContent = currentQuestion.answers[i].text;
    answerElement.classList.add("answer-btn");
    answerElement.addEventListener("click", function() {
      if (answersDisabled) return;
      answersDisabled = true;

      if (currentQuestion.answers[i].correct === true) {
        answerElement.classList.add("correct");
        score++;
        scoreSpan.textContent = score;
      } else {
        answerElement.classList.add("incorrect");
      }

      // Highlight the correct answer
      Array.from(answersContainer.children).forEach((btn, idx) => {
        if (currentQuestion.answers[idx].correct) {
          btn.classList.add("correct");
        }
        btn.style.pointerEvents = "none";
      });
      

      // Move to next question after a short delay
      
      setTimeout(function() {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
          showQuestion();
        } else {
          quizScreen.classList.remove("active");
          resultScreen.classList.add("active");
          resultQuiz();
        }
      }, 1000);
      
    });
    answersContainer.appendChild(answerElement);
  }
}

function resultQuiz(){
  finalScoreSpan.textContent = score;
  const scorePercent = (score / quizQuestions.length) * 100;
  if (scorePercent === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (scorePercent >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (scorePercent >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (scorePercent >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}


function restartQuiz(){
  startScreen.classList.add("active");
  resultScreen.classList.remove("active");
  console.log("restart quiz")
}