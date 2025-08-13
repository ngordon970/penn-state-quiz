// DOM elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
    {
        question:"What is Penn State's Mascot?",
        answers: [
            {text: "Nittany Lion", correct: "true"},
            {text: "Blue Jay", correct: "false"},
            {text: "Mountain Cat", correct: "false"},
            {text: "Golden Bear", correct: "false"},
        ]
    },

    {
        question:"In which city is Penn State’s main campus located?",
        answers: [
            {text: "Pittsburgh", correct: "false"},
            {text: "Harrisburg", correct: "false"},
            {text: "State College", correct: "true"},
            {text: "Philadelphia", correct: "false"},
        ]
    },

    {
        question:"What is the name of Penn State’s football stadium?",
        answers: [
            {text: "Beaver Stadium", correct: "true"},
            {text: "Nittany Field", correct: "false"},
            {text: "Blue & White Arena", correct: "false"},
            {text: "Lions’ Den", correct: "false"},
        ]
    },

    {
        question:"Which large annual student-run philanthropy event is Penn State known for?",
        answers: [
            {text: "Big Ten Rally", correct: "false"},
            {text: "Blue-White Game", correct: "false"},
            {text: "THON", correct: "true"},
            {text: "Nittany Pride Week", correct: "false"},
        ]
    },

    {
        question:"When was Penn State founded?",
        answers: [
            {text: "1845", correct: "false"},
            {text: "1855", correct: "true"},
            {text: "1865", correct: "false"},
            {text: "1875", correct: "false"},
        ]
    },
]

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;    

// EVENT LISTENERS

startButton.addEventListener("click", startQuiz)
restartButton.addEventListener("click", restartQuiz)

function startQuiz(){
    //reset vars
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = score;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}

function showQuestion() {
    //reset state
    answersDisabled = false;
    const currentQuestion = quizQuestions[currentQuestionIndex];

    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = (progressPercent + "%");

    questionText.textContent = currentQuestion.question;

    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach(answer =>{
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");

        button.dataset.correct = String(answer.correct);

        button.addEventListener("click", selectAnswer);

        answersContainer.appendChild(button);

        

    })
}

function selectAnswer(event) {
     if (answersDisabled) {
        return;
     }

     answersDisabled = true;

     const selectedButton = event.target;

     const isCorrect = Boolean(selectedButton.dataset.correct === "true");

     Array.from(answersContainer.children).forEach((button) => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
            button.textContent = button.textContent + (" ✓");
        }
        else if (button === selectedButton){
            button.classList.add("incorrect");
            button.textContent = button.textContent + (" ❌");
        }
    })

    if(isCorrect) {
            score++;
            scoreSpan.textContent = score; 
        }

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
            showQuestion()
        } else {
            showResults()
        }
    }, 1200)
    
}

function showResults() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    finalScoreSpan.textContent = score;
    const scorePercentage = (score/quizQuestions.length) * 100;

    if (scorePercentage == 100) {
        resultMessage.textContent = "Perfect score! you’re a Penn State expert!";
    } else if (scorePercentage >= 80) {
        resultMessage.textContent = "Great job, you really know your Penn State facts!"; 
    } else if (scorePercentage >= 60) {
        resultMessage.textContent = "Not bad, you’ve got a solid knowledge about Penn State.";
    } else if (scorePercentage >= 40) {
        resultMessage.textContent = "Good try, there's lots to learn about Penn State!";
    } else {
        resultMessage.textContent = "Seems like time for a crash course on Penn State 101!";
    }
}

function restartQuiz() {
    resultScreen.classList.remove("active");
    quizScreen.classList.add("active");

    startQuiz();    
}


