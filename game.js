const question = document.getElementById("question");
const choices = Array.from(document.getElementsByClassName("choice-text"));
const progressText = document.getElementById('progressText');
const scoreText = document.getElementById('score');
const progressBarFull = document.getElementById('progressBarFull');
const timerText = document.getElementById('timerText'); 

let currentQuestion = {};
let acceptingAnswers = false;
let score = 0;
let questionCounter = 0;
let availableQuestions = [];
let timer; 

let questions = [
    {
        "question": "What does HTML stand for?",
        "choice1": "HyperText Markup Language",
        "choice2": "Hyperlink Text Markup Language",
        "choice3": "Hyperlink and Text Marking Language",
        "choice4": "Hyper Tool Markup Language",
        "answer": 1
    },
    {
        "question": "Which property is used in CSS to change the background color of an element?",
        "choice1": "color",
        "choice2": "background-color",
        "choice3": "bg-color",
        "choice4": "background",
        "answer": 2
    },
    {
        "question": "Which PHP function is used to display output?",
        "choice1": "print()",
        "choice2": "echo()",
        "choice3": "show()",
        "choice4": "output()",
        "answer": 2
    },
    {
        "question": "What is the correct syntax for referring to an external JavaScript file?",
        "choice1": "<script src='filename.js'>",
        "choice2": "<script href='filename.js'>",
        "choice3": "<script name='filename.js'>",
        "choice4": "<script file='filename.js'>",
        "answer": 1
    },
    {
        "question": "Which tag is used to create a hyperlink in HTML?",
        "choice1": "<link>",
        "choice2": "<hyperlink>",
        "choice3": "<a>",
        "choice4": "<href>",
        "answer": 3
    },
    {
        "question": "Which of the following is a valid way to apply styles in CSS?",
        "choice1": "Inline styles",
        "choice2": "Internal stylesheet",
        "choice3": "External stylesheet",
        "choice4": "All of the above",
        "answer": 4
    },
    {
        "question": "What is PHP mainly used for?",
        "choice1": "Styling web pages",
        "choice2": "Creating web applications and dynamic content",
        "choice3": "Structuring web content",
        "choice4": "Building client-side logic",
        "answer": 2
    },
    {
        "question": "What is the correct way to declare a JavaScript variable?",
        "choice1": "variable myVar = value;",
        "choice2": "let myVar = value;",
        "choice3": "var: myVar = value;",
        "choice4": "v myVar = value;",
        "answer": 2
    },
    {
        "question": "In CSS, which property is used to make text bold?",
        "choice1": "font-style",
        "choice2": "text-weight",
        "choice3": "font-weight",
        "choice4": "text-bold",
        "answer": 3
    },
    {
        "question": "What does the 'isset()' function do in PHP?",
        "choice1": "Checks if a variable is empty",
        "choice2": "Checks if a variable is null",
        "choice3": "Checks if a variable is set and not null",
        "choice4": "Checks if a variable is undefined",
        "answer": 3
    }
];



// CONSTANTS
const CORRECT_BONUS = 10;
const MAX_QUESTIONS = 10;
const TIME_LIMIT = 10;

startGame = () => {
    questionCounter = 0;
    score = 0;
    availableQuestions = [...questions];
    getNewQuestion();
};

startTimer = () => {
    let timeRemaining = TIME_LIMIT;
    timerText.innerText= `Time Left: ${timeRemaining} seconds`;
    timer = setInterval(() => {
        timeRemaining--;
        timerText.innerText = `Time Left: ${timeRemaining} seconds`;
        if (timeRemaining <= 0) {
            clearInterval(timer);
            getNewQuestion(); // Move to the next question if time runs out
        }
    }, 1000);
};

getNewQuestion = () => {
    if (availableQuestions.length === 0 || questionCounter >= MAX_QUESTIONS) {
        localStorage.setItem("mostRecentScore", score);
        // go to the end page
        return window.location.assign("end.html");
    }
    questionCounter++;
    progressText.innerText = `Question ${questionCounter}/${MAX_QUESTIONS}`;
    // update the progress bar
    progressBarFull.style.width = `${(questionCounter / MAX_QUESTIONS) * 100}%`;
    const questionIndex = Math.floor(Math.random() * availableQuestions.length);
    currentQuestion = availableQuestions[questionIndex];
    question.innerText = currentQuestion.question;

    choices.forEach(choice => {
        const number = choice.dataset['number'];
        choice.innerText = currentQuestion['choice' + number];
    });

    availableQuestions.splice(questionIndex, 1);
    acceptingAnswers = true;
    clearInterval(timer); // Clear any existing timer
    startTimer(); // Start a new timer for each question
};

choices.forEach(choice => {
    choice.addEventListener('click', e => {
        if (!acceptingAnswers) return;

        acceptingAnswers = false;
        const selectedChoice = e.target;
        const selectedAnswer = selectedChoice.dataset['number'];

        const classToApply = selectedAnswer == currentQuestion.answer ? "correct" : "incorrect";

        // Mark the selected choice
        selectedChoice.parentElement.classList.add(classToApply);

        // Highlight the correct choice
        if (classToApply === "incorrect") {
            const correctChoice = choices.find(choice => {
                return choice.dataset['number'] == currentQuestion.answer;
            });
            correctChoice.parentElement.classList.add("correct");
        }

        if (classToApply === "correct") {
            incrementScore(CORRECT_BONUS);
        }

        setTimeout(() => {
            selectedChoice.parentElement.classList.remove(classToApply);
            const correctChoice = choices.find(choice => {
                return choice.dataset['number'] == currentQuestion.answer;
            });
            correctChoice.parentElement.classList.remove("correct");
            getNewQuestion();
        }, 1000); 
    });
});

incrementScore = num => {
    score += num;
    scoreText.innerText = score;
}

startGame();
