// TIMER -----------------------------------------------------
let totalSeconds = 35 * 60;

function updateTimer() {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;

    seconds = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById("timer-time").innerText = minutes + ":" + seconds;
    if (totalSeconds <= 300) {
        document.getElementById("timer-time").style.color = "red";
    }
    if (totalSeconds > 0) {
                totalSeconds--;
            } else {
                // When timer reaches 00:00 → redirect to next section
                window.location.href = "mat2 section.html";
            }

    if (totalSeconds > 0) totalSeconds--;
}
let timerInterval = setInterval(updateTimer, 1000);

// DIRECTIONS MODAL ------------------------------------------
function openDirections() {
    document.getElementById("directions-modal").style.display = "flex";
}
function closeDirections() {
    document.getElementById("directions-modal").style.display = "none";
}
window.onclick = function (e) {
    const modal = document.getElementById("directions-modal");
    if (e.target === modal) modal.style.display = "none";
}

// TIMER HIDE / SHOW -----------------------------------------
function hideTimer() {
    document.getElementById("timer-time").style.display = "none";
    document.getElementById("hide-btn").style.display = "none";
    document.getElementById("timer-hidden").style.display = "block";
}
function showTimer() {
    document.getElementById("timer-time").style.display = "block";
    document.getElementById("hide-btn").style.display = "inline-block";
    document.getElementById("timer-hidden").style.display = "none";
}
// QUESTIONS DATABASE
const QUESTIONS = [
    {
        question: "If 3x - 5 = 16, what is the value of x?",
        choices: ["5", "6", "7", "8"],
        correct: 0
    },
    {
        question: "What is the slope of the line given by the equation (2y = 6x + 4)?",
        choices: ["3", "6", "9", "12"],
        correct: 0
    },
    {
        question: "A right triangle has legs of 6 and 8. What is the length of the hypotenuse?",
        choices: ["23", "12", "10", "4"],
        correct: 0
    },
    {
        question: "If 2(a+3)=14, what is the value of a?",
        choices: ["2", "3", "4", "7"],
        correct: 0
    },
    {
        question: "A line passes through (2, -3) and (4, 5). What is the slope of this line?",
        choices: ["2", "3", "4", "7"],
        correct: 0
    },
    {
        question: "In the xy-plane, a line with slope -2 passes through (1,4). Which point also lies on this line?",
        choices: ["(2,2)", "(2,6)", "(0,4)", "(0,6)"],
        correct: 0
    },
    {
        question: "If 3n + 4 = 25, what is the value of n?",
        choices: ["10", "12", "14", "16"],
        correct: 0
    },
    {
        question: "The average (arithmetic mean) of 4, 7, and x is 9. What is x?",
        choices: ["12", "14", "16", "18"],
        correct: 0
    },
    {
        question: "Which expression is equivalent to (x + 2)^2 - 9?",
        choices: ["x^2 + 4x - 5", "x^2 + 2x - 9", "x^2 + 6x + 4", "x^2 + 4x + 5"],
        correct: 0
    },
    {
        question: "A rectangle has length 10 and width w. If its perimeter is 32, what is w?",
        choices: ["6", "7", "8", "9"],
        correct: 0
    },
    {
        question: "If 3x - 5 = 16, what is the value of x?",
        choices: ["5", "6", "7", "8"],
        correct: 0
    },
    {
        question: "What is the slope of the line given by the equation (2y = 6x + 4)?",
        choices: ["3", "6", "9", "12"],
        correct: 0
    },
    {
        question: "A right triangle has legs of 6 and 8. What is the length of the hypotenuse?",
        choices: ["23", "12", "10", "4"],
        correct: 0
    },
    {
        question: "If 2(a+3)=14, what is the value of a?",
        choices: ["2", "3", "4", "7"],
        correct: 0
    },
    {
        question: "A line passes through (2, -3) and (4, 5). What is the slope of this line?",
        choices: ["2", "3", "4", "7"],
        correct: 0
    },
    {
        question: "In the xy-plane, a line with slope -2 passes through (1,4). Which point also lies on this line?",
        choices: ["(2,2)", "(2,6)", "(0,4)", "(0,6)"],
        correct: 0
    },
    {
        question: "If 3n + 4 = 25, what is the value of n?",
        choices: ["10", "12", "14", "16"],
        correct: 0
    },
    {
        question: "The average (arithmetic mean) of 4, 7, and x is 9. What is x?",
        choices: ["12", "14", "16", "18"],
        correct: 0
    },
    {
        question: "Which expression is equivalent to (x + 2)^2 - 9?",
        choices: ["x^2 + 4x - 5", "x^2 + 2x - 9", "x^2 + 6x + 4", "x^2 + 4x + 5"],
        correct: 0
    },
    {
        question: "A rectangle has length 10 and width w. If its perimeter is 32, what is w?",
        choices: ["6", "7", "8", "9"],
        correct: 0
    },
    {
        question: "In the xy-plane, a line with slope -2 passes through (1,4). Which point also lies on this line?",
        choices: ["(2,2)", "(2,6)", "(0,4)", "(0,6)"],
        correct: 0
    },
    {
        question: "If 3n + 4 = 25, what is the value of n?",
        choices: ["10", "12", "14", "16"],
        correct: 0
    },

    // Add all 27 here
];

let currentQuestion = 0;

// LOAD CONTENT
function loadQuestion() {
    const q = QUESTIONS[currentQuestion];

    document.getElementById("question-title").innerHTML = q.question;

    document.getElementById("questionNumber").innerText = currentQuestion + 1;

    document.getElementById("choiceA").innerHTML = q.choices[0];
    document.getElementById("choiceB").innerHTML = q.choices[1];
    document.getElementById("choiceC").innerHTML = q.choices[2];
    document.getElementById("choiceD").innerHTML = q.choices[3];

    document.getElementById("question-number-btn").innerHTML =
        `Question ${currentQuestion+1} of ${QUESTIONS.length}`;
}
loadQuestion();

// NEXT BUTTON
document.getElementById("next-btn").onclick = () => {
    if (currentQuestion < QUESTIONS.length - 1) {
        currentQuestion++;
        loadQuestion();
    }
};

// BACK BUTTON
document.getElementById("back-btn").onclick = () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
};

function loadQuestion() {
    const q = QUESTIONS[currentQuestion];

    document.getElementById("question-title").innerHTML = q.question;
    document.getElementById("questionNumber").innerText = currentQuestion + 1;

    document.getElementById("choiceA").innerHTML = q.choices[0];
    document.getElementById("choiceB").innerHTML = q.choices[1];
    document.getElementById("choiceC").innerHTML = q.choices[2];
    document.getElementById("choiceD").innerHTML = q.choices[3];

    document.getElementById("question-number-btn").innerHTML =
        `Question ${currentQuestion + 1} of ${QUESTIONS.length}`;

    // ⬇⬇⬇ SHOW/HIDE BACK BUTTON
    if (currentQuestion === 0) {
        document.getElementById("back-btn").style.visibility = "hidden";
    } else {
        document.getElementById("back-btn").style.visibility = "visible";
    }

}