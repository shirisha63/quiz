
const questions = [
    {
        question: "Which language is used to create web page structure?",
        answers: [
            { text: "CSS", correct: false },
            { text: "HTML", correct: true },
            { text: "Java", correct: false },
            { text: "Python", correct: false }
        ]
    },
    {
        question: "Which language is used for styling web pages?",
        answers: [
            { text: "HTML", correct: false },
            { text: "Java", correct: false },
            { text: "CSS", correct: true },
            { text: "C++", correct: false }
        ]
    },
    {
        question: "Which language makes web pages interactive?",
        answers: [
            { text: "JavaScript", correct: true },
            { text: "HTML", correct: false },
            { text: "CSS", correct: false },
            { text: "SQL", correct: false }
        ]
    },
    {
        question: "Which company developed Java?",
        answers: [
            { text: "Microsoft", correct: false },
            { text: "Google", correct: false },
            { text: "Sun Microsystems", correct: true },
            { text: "Apple", correct: false }
        ]
    },
    {
        question: "What does CPU stand for?",
        answers: [
            { text: "Central Processing Unit", correct: true },
            { text: "Computer Personal Unit", correct: false },
            { text: "Central Program Utility", correct: false },
            { text: "Control Processing User", correct: false }
        ]
    },
    {
        question: "Which symbol is used for comments in JavaScript (single line)?",
        answers: [
            { text: "<!-- -->", correct: false },
            { text: "//", correct: true },
            { text: "**", correct: false },
            { text: "##", correct: false }
        ]
    },
    {
        question: "Which database language is used to manage data?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: false },
            { text: "SQL", correct: true },
            { text: "XML", correct: false }
        ]
    },
    {
        question: "Which data structure follows FIFO?",
        answers: [
            { text: "Stack", correct: false },
            { text: "Queue", correct: true },
            { text: "Tree", correct: false },
            { text: "Graph", correct: false }
        ]
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        answers: [
            { text: "<p>", correct: false },
            { text: "<img>", correct: false },
            { text: "<a>", correct: true },
            { text: "<h1>", correct: false }
        ]
    },
    {
        question: "Which keyword declares a constant in JavaScript?",
        answers: [
            { text: "var", correct: false },
            { text: "let", correct: false },
            { text: "const", correct: true },
            { text: "int", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answerButtons");
const nextButton = document.getElementById("nextBtn");
const timerElement = document.getElementById("timer");
const feedbackElement = document.getElementById("feedback");
const questionNumber = document.getElementById("questionNumber");
const progressBar = document.getElementById("progressBar");

const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");
const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const restartButton = document.getElementById("restartBtn");

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer = null;
let answered = false;

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    quizBox.classList.remove("hidden");
    resultBox.classList.add("hidden");

    showQuestion();
}

function showQuestion() {
    clearInterval(timer);

    answered = false;
    timeLeft = 15;

    nextButton.disabled = true;
    feedbackElement.textContent = "";
    answerButtons.innerHTML = "";

    let question = questions[currentQuestion];

    questionElement.textContent = question.question;

    questionNumber.textContent =
        `Question ${currentQuestion + 1}/${questions.length}`;

    progressBar.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    timerElement.textContent = timeLeft;

    question.answers.forEach(answer => {

        const button = document.createElement("button");

        button.textContent = answer.text;
        button.classList.add("answer-btn");

        button.addEventListener("click", () => {
            selectAnswer(button, answer.correct);
        });

        answerButtons.appendChild(button);
    });

    startTimer();
}

function startTimer() {
    timer = setInterval(() => {

        timeLeft--;

        timerElement.textContent = timeLeft;

        if (timeLeft <= 5) {
            timerElement.style.color = "#ff6b81";
        } else {
            timerElement.style.color = "#ffd166";
        }

        if (timeLeft <= 0) {
            clearInterval(timer);
            timeUp();
        }

    }, 1000);
}

function selectAnswer(selectedButton, correct) {

    if (answered) return;

    answered = true;
    clearInterval(timer);

    if (correct) {
        score++;
        selectedButton.classList.add("correct");
        feedbackElement.textContent = "✓ Correct Answer!";
        feedbackElement.style.color = "#35e69b";
    } else {
        selectedButton.classList.add("wrong");
        feedbackElement.textContent = "✗ Wrong Answer!";
        feedbackElement.style.color = "#ff6b81";
    }

    showCorrectAnswer();

    nextButton.disabled = false;
}

function showCorrectAnswer() {

    const buttons = answerButtons.children;

    questions[currentQuestion].answers.forEach((answer, index) => {

        if (answer.correct) {
            buttons[index].classList.add("correct");
        }

        buttons[index].disabled = true;
    });
}

function timeUp() {

    if (answered) return;

    answered = true;

    feedbackElement.textContent = "⏰ Time's up!";
    feedbackElement.style.color = "#ffd166";

    showCorrectAnswer();

    nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }

});

function showResult() {

    clearInterval(timer);

    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    progressBar.style.width = "100%";

    finalScore.textContent = `${score}/${questions.length}`;

    if (score >= 8) {
        resultMessage.textContent = "🏆 Excellent! You're a Champion!";
    } else if (score >= 5) {
        resultMessage.textContent = "👏 Good Job! Keep Learning!";
    } else {
        resultMessage.textContent = "💪 Keep Practicing! You Can Do It!";
    }
}

restartButton.addEventListener("click", startQuiz);

startQuiz();
