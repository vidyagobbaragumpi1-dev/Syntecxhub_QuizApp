// ===============================
// Get HTML Elements
// ===============================

const welcomeScreen = document.getElementById("welcome-screen");
const startButton = document.getElementById("start-btn");

const quizSection = document.getElementById("quiz");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

const questionNumber = document.getElementById("question-number");
const scoreElement = document.getElementById("score");
const progressBar = document.getElementById("progress");
const timerElement = document.getElementById("timer");

const resultContainer = document.getElementById("result-container");
const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");


// ===============================
// Quiz Questions
// ===============================

const questions = [
    {
        question: "Which language is used to structure a web page?",
        answers: [
            { text: "Python", correct: false },
            { text: "HTML", correct: true },
            { text: "Java", correct: false },
            { text: "SQL", correct: false }
        ]
    },
    {
        question: "Which language is used to style a web page?",
        answers: [
            { text: "CSS", correct: true },
            { text: "HTML", correct: false },
            { text: "Python", correct: false },
            { text: "SQL", correct: false }
        ]
    },
    {
        question: "Which language makes a web page interactive?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: false },
            { text: "JavaScript", correct: true },
            { text: "SQL", correct: false }
        ]
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        answers: [
            { text: "<p>", correct: false },
            { text: "<img>", correct: false },
            { text: "<div>", correct: false },
            { text: "<a>", correct: true }
        ]
    },
    {
        question: "Which keyword declares a variable that can be reassigned in JavaScript?",
        answers: [
            { text: "const", correct: false },
            { text: "let", correct: true },
            { text: "static", correct: false },
            { text: "define", correct: false }
        ]
    }
];


// ===============================
// Quiz Variables
// ===============================

let currentQuestionIndex = 0;
let score = 0;
let answerSelected = false;
let timeLeft = 15;
let timerInterval = null;

// ===============================
// Countdown Timer
// ===============================

function startTimer() {
    clearInterval(timerInterval);

    timeLeft = 15;
    timerElement.textContent = `⏳ ${timeLeft}s`;
    timerElement.classList.remove("warning");

    timerInterval = setInterval(() => {
        timeLeft--;

        timerElement.textContent = `⏳ ${timeLeft}s`;

        if (timeLeft <= 5) {
            timerElement.classList.add("warning");
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;

            handleTimeUp();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}
// ===============================
// Handle Time Running Out
// ===============================

function handleTimeUp() {
    if (answerSelected) {
        return;
    }

    answerSelected = true;

    // Highlight the correct answer
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }

        button.disabled = true;
    });

    timerElement.textContent = "⏰ Time's up!";
    timerElement.classList.add("warning");

    // Allow the user to continue
    nextButton.disabled = false;
}

// ===============================
// Start the Quiz
// ===============================

function startQuiz() {
    // Hide the welcome and result screens
    welcomeScreen.classList.add("hidden");
    resultContainer.classList.add("hidden");

    // Display the quiz
    quizSection.classList.remove("hidden");

    // Reset quiz values
    currentQuestionIndex = 0;
    score = 0;

    scoreElement.textContent = "Score: 0";
    progressBar.style.width = "0%";

    // Display the first question
    showQuestion();
}


// ===============================
// Display a Question
// ===============================

function showQuestion() {
    resetState();

    const currentQuestion = questions[currentQuestionIndex];

    // Update question number
    questionNumber.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    // Display the question
    questionElement.textContent = currentQuestion.question;

    // Update progress bar
    progressBar.style.width =
        `${(currentQuestionIndex / questions.length) * 100}%`;

    // Create answer buttons
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");

        button.textContent = answer.text;
        button.classList.add("answer-btn");

        if (answer.correct) {
            button.dataset.correct = "true";
        }

        button.addEventListener("click", selectAnswer);

        answerButtons.appendChild(button);
    });

    // Disable Next until an answer is selected
    nextButton.disabled = true;

    // Change button text on the last question
    if (currentQuestionIndex === questions.length - 1) {
        nextButton.textContent = "Submit ✓";
    } else {
        nextButton.textContent = "Next →";
    }
    startTimer();
}


// ===============================
// Reset Previous Question
// ===============================
stopTimer();
function resetState() {
    answerSelected = false;

    nextButton.disabled = true;

    // Remove previous answer buttons
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}


// ===============================
// Select an Answer
// ===============================

function selectAnswer(event) {
    // Prevent selecting multiple answers
    if (answerSelected) {
        return;
    }

    answerSelected = true;
    stopTimer();

    const selectedButton = event.currentTarget;

    const isCorrect =
        selectedButton.dataset.correct === "true";

    // Update score if the answer is correct
    if (isCorrect) {
        score++;

        scoreElement.textContent = `Score: ${score}`;
    }

    // Display correct and incorrect answers
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if (button === selectedButton) {
            button.classList.add("incorrect");
        }

        button.disabled = true;
    });

    // Update progress
    progressBar.style.width =
        `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

    // Enable Next or Submit
    nextButton.disabled = false;
}


// ===============================
// Next Question or Submit Quiz
// ===============================

function handleNextButton() {
    if (!answerSelected) {
        return;
    }

    if (currentQuestionIndex < questions.length - 1) {
        // Move to the next question
        currentQuestionIndex++;

        showQuestion();
    } else {
        // Finish the quiz
        showResults();
    }
}


// ===============================
// Display Final Results
// ===============================

function showResults() {
    // Hide the quiz
    quizSection.classList.add("hidden");

    // Show the result screen
    resultContainer.classList.remove("hidden");

    // Display final score
    finalScore.textContent =
        `Your score: ${score} / ${questions.length}`;

    // Calculate percentage
    const percentage =
        (score / questions.length) * 100;

    // Display a suitable message
    if (percentage === 100) {
        resultMessage.textContent =
            "🏆 Perfect score! Excellent work!";
    } else if (percentage >= 60) {
        resultMessage.textContent =
            "🎉 Great job! You have a good understanding.";
    } else {
        resultMessage.textContent =
            "💪 Keep practising! You can do even better next time.";
    }

    // Complete the progress bar
    progressBar.style.width = "100%";
}


// ===============================
// Button Event Listeners
// ===============================

// Start button
startButton.addEventListener("click", startQuiz);

// Next and Submit button
nextButton.addEventListener("click", handleNextButton);

// Restart button
restartButton.addEventListener("click", startQuiz);