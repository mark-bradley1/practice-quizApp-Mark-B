// Test data
const quizData = [
  {
    question: "Inside which HTML element do we put the JavaScript?",
    options: ["<javascript>", "<script>", "<js>", "<scripting>"],
    correctIndex: 1,
  },
  {
    question:
      "What is the correct syntax for referring to an external script called xxx.js?",
    options: [
      "<script name='xxx.js'",
      "<script src='xxx.js'",
      "<script href='xxx.js'",
      "<script='xxx.js'",
    ],
    correctIndex: 1,
  },
  {
    question: "How do you write 'Hello World' in an alert box?",
    options: [
      "msg('Hello World')",
      "msgBox('Hello World')",
      "alert('Hello World')",
      "alertBox('Hello World')",
    ],
    correctIndex: 2,
  },
  {
    question: "How do you create a function in JavaScript?",
    options: [
      "function myFunction()",
      "function = myFunction()",
      "function: myFunction()",
      "func = myFunction()",
    ],
    correctIndex: 0,
  },
  {
    question: "What is the correct way to write a JavaScript array?",
    options: [
      "let colors = ['red', 'green', 'blue']",
      "let colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')",
      "let colors = (1: 'red', 2: 'green', 3: 'blue')",
      "'red', 'green', 'blue'",
    ],
    correctIndex: 0,
  },
];
// Objects represent elements on the page
const question = document.getElementById("question");
const choiceButtons = document.querySelectorAll(".choice-buttons");
const result = document.getElementById("result");
const nextQuestionButton = document.getElementById("next-question");

// Any other variables needed
let currentQuestionIndex = 0;

renderQuestion();

choiceButtons.forEach((button) =>
  button.addEventListener("click", handleOptionClick)
);
nextQuestionButton.addEventListener("click", handleNextQuestionClick);

// Functions

// Render Question
function renderQuestion() {
  let currentQuestionData = quizData[currentQuestionIndex];
  question.innerText = currentQuestionData.question;
  choiceButtons.forEach((button, i) => {
    button.innerText = currentQuestionData.options[i];
    button.disabled = false;
  });
  result.innerText = "";
  nextQuestionButton.style.display = "none";
}
// Determine if continuing or ending
function handleNextQuestionClick(event) {
  event.preventDefault();
  currentQuestionIndex++;
  if (currentQuestionIndex == quizData.length) {
    question.innerHTML = "<h2>Quiz Completed!</h2>";
    result.innerText = "Thank you for playing.";
    choiceButtons.forEach((button) => {
      button.style.display = "none";
    });
    nextQuestionButton.style.display = "none";
  } else {
    renderQuestion();
  }
}

// Click handler
function handleOptionClick(event) {
  event.preventDefault();
  let selectedButton = event.target;
  let selectedIndex = Array.from(choiceButtons).indexOf(selectedButton);
  let isCorrect = selectedIndex === quizData[currentQuestionIndex].correctIndex;

  result.innerText = isCorrect ? "Correct Answer" : "Sorry that is not correct";

  choiceButtons.forEach((button) => (button.disabled = true));
  nextQuestionButton.style.display = "block";
}
