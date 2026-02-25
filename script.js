const quizData = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        answer: 2
    },
    {
        question: "Which language is used for web apps?",
        options: ["Python", "JavaScript", "C++", "Java"],
        answer: 1
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: 1
    },
    {
        question: "Which animal is known as the King of Jungle?",
        options: ["Tiger", "Lion", "Elephant", "Leopard"],
        answer: 1
    },
    {
        question: "Which element has the chemical symbol O?",
        options: ["Oxygen", "Gold", "Osmium", "Iron"],
        answer: 0
    },
    {
        question: "What is 5 + 7?",
        options: ["10", "11", "12", "13"],
        answer: 2
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["Shakespeare", "Hemingway", "Tolkien", "Orwell"],
        answer: 0
    }
];

// Shuffle questions randomly
function shuffle(array) {
    for (let i = array.length -1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i+1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}
shuffle(quizData);

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15; // 15 seconds per question

const questionEl = document.getElementById("question");
const buttons = document.getElementsByClassName("option-btn");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart");

// Display question
function loadQuestion() {
    const q = quizData[currentQuestion];
    questionEl.innerText = `⏳ ${timeLeft}s - ${q.question}`;
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].innerText = q.options[i];
        buttons[i].style.backgroundColor = "#4CAF50"; // reset color
        buttons[i].disabled = false;
    }
    startTimer();
}

// Timer function
function startTimer() {
    clearInterval(timer);
    timeLeft = 15;
    timer = setInterval(() => {
        questionEl.innerText = `⏳ ${timeLeft}s - ${quizData[currentQuestion].question}`;
        timeLeft--;
        if (timeLeft < 0) {
            clearInterval(timer);
            showCorrectAnswer();
        }
    }, 1000);
}

// Check answer
function checkAnswer(index) {
    clearInterval(timer);
    const correctIndex = quizData[currentQuestion].answer;
    if (index === correctIndex) {
        score++;
        buttons[index].style.backgroundColor = "green";
        buttons[index].innerText += " ✅";
    } else {
        buttons[index].style.backgroundColor = "red";
        buttons[index].innerText += " ❌";
        buttons[correctIndex].style.backgroundColor = "green";
        buttons[correctIndex].innerText += " ✅";
    }
    disableButtons();
    setTimeout(nextQuestion, 1500); // wait 1.5s before next
}

// Show correct answer when time runs out
function showCorrectAnswer() {
    const correctIndex = quizData[currentQuestion].answer;
    buttons[correctIndex].style.backgroundColor = "green";
    buttons[correctIndex].innerText += " ✅";
    disableButtons();
    setTimeout(nextQuestion, 1500);
}

// Disable all buttons
function disableButtons() {
    for (let btn of buttons) {
        btn.disabled = true;
    }
}

// Move to next question or end quiz
function nextQuestion() {
    currentQuestion++;
    if(currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        document.getElementById("quiz").style.display = "none";
        scoreEl.innerText = `🎉 Your Score: ${score} / ${quizData.length}`;
        restartBtn.style.display = "inline-block";
    }
}

// Restart quiz
function restartQuiz() {
    shuffle(quizData);
    currentQuestion = 0;
    score = 0;
    document.getElementById("quiz").style.display = "block";
    restartBtn.style.display = "none";
    scoreEl.innerText = "";
    loadQuestion();
}

// Initial load
loadQuestion();
restartBtn.style.display = "none";