const Username = document.getElementById("Username");
const saveScoreBtn = document.getElementById("saveScoreBtn");
const finalScore = document.getElementById("finalScore");
const mostRecentScore = localStorage.getItem("mostRecentScore");

const highScores = JSON.parse(localStorage.getItem("highScores")) || [];

const MAX_HIGH_SCORES = 15;

finalScore.innerText = mostRecentScore;

Username.addEventListener("keyup", () => {
    saveScoreBtn.disabled = !Username.value;
});

saveHighScore = e => {
    console.log("clicked the save button!");
    e.preventDefault();

    const score = {
        score: Math.floor(Math.random() * 200),
        name: Username.value
    };
    highScores.push(score);
    highScores.sort((a,b) => b.score - a.score)
    highScores.splice(15);


    localStorage.setItem("highScores", JSON.stringify(highScores));
    window.location.assign("index.html");
};
