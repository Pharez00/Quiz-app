const highScoresList = document.getElementById("highScoresList");
const highScores = JSON.parse(localStorage.getItem("highScores")) || [];

// Map over highScores and create list items
const highScoresHTML = highScores.map(score => {
    return `<li class="high-score">${score.name} - ${score.score}</li>`;
}).join("");

// Set the innerHTML of highScoresList
highScoresList.innerHTML = highScoresHTML;
