function calculateRunRate(runs, balls){
    return balls === 0
        ? "0.00"
        : ((runs * 6) / balls).toFixed(2);
}

function calculateOvers(balls){
    return Math.floor(balls / 6) + "." + (balls % 6);
}

function wicketsLeft(wickets){
    return 10 - wickets;
}