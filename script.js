let runs = 0;
let wickets = 0;
let balls = 0;

function addRuns(run){

    runs += run;
    balls++;

    updateScore();
    addCommentary(getOvers(), run, getComment(run));
}

function addWicket(){

    wickets++;
    balls++;

    updateScore();
    addCommentary(getOvers(), "W", "WICKET FALLS!");
}

function updateScore(){

    document.getElementById("score").innerText =
        runs + "/" + wickets;

    document.getElementById("overs").innerText =
        getOvers();

    document.getElementById("balls").innerText =
        balls;

    document.getElementById("strikeRate").innerText =
        balls === 0 ? "0.00" :
        ((runs / balls) * 100).toFixed(2);

    document.getElementById("runRate").innerText =
        balls === 0 ? "0.00" :
        ((runs * 6) / balls).toFixed(2);

    document.getElementById("wicketsLeft").innerText =
        10 - wickets;
}

function getOvers(){
    return Math.floor(balls / 6) + "." + (balls % 6);
}

function getComment(run){

    switch(run){

        case 0:
            return "Dot Ball";

        case 1:
            return "Single Taken";

        case 2:
            return "Two Runs";

        case 3:
            return "Three Runs";

        case 4:
            return "FOUR! Excellent Shot";

        case 6:
            return "SIX! Into The Crowd";

        default:
            return "";
    }
}

function addCommentary(over, run, text){

    const li = document.createElement("li");

    li.innerHTML =
        `<strong>${over}</strong> | ${run} | ${text}`;

    document.getElementById("commentary")
            .prepend(li);
}

function resetMatch(){

    runs = 0;
    wickets = 0;
    balls = 0;

    document.getElementById("commentary").innerHTML = "";

    updateScore();
}

updateScore();