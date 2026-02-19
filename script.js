function play(userChoice) {

    let choices = ["rock", "paper", "scissors"];

    let randomIndex = Math.floor(Math.random() * 3);

    let computerChoice = choices[randomIndex];

    let result = "";

    if (userChoice === computerChoice) {
        result = "Draw 😐";
    }
    else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {
        result = "You Win 😎";
    }
    else {
        result = "You Lose 😢";
    }

    document.getElementById("result").innerHTML =
        "You: " + userChoice +
        " | Computer: " + computerChoice +
        "<br>" + result;
}
