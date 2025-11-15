let btns = document.querySelectorAll(".btn");
let playerChoiceDisplay = document.getElementById("player-choice-display");
let computerChoiceDisplay = document.getElementById("computer");
let result = document.getElementById("result");
let userPoints = document.getElementById("userPoint");
let computerPoints = document.getElementById("ComputerPoint");
let winnerDiv = document.getElementById("winner");
let playAgain = document.getElementById("playAgain");

let userChoice;
let computerChoice = ["Rock", "Paper", "Scissors"];

let rounds = 10;
let userP = 0;
let computerP = 0;


function game(user) {
  let randomNu = Math.floor(Math.random() * 3);

  playerChoiceDisplay.textContent = user;

  computerChoiceDisplay.textContent = computerChoice[randomNu];
 
  if (user === "Rock" && computerChoice[randomNu] === "Scissors") {
    result.textContent = "User won!";
    userP++;
    userPoints.textContent = userP;
  } else if (user === "Paper" && computerChoice[randomNu] === "Rock") {
    result.textContent = "User won!";
    userP++;
    userPoints.textContent = userP;
  } else if (user === "Scissors" && computerChoice[randomNu] === "Paper") {
    result.textContent = "User won!";
    userP++;
    userPoints.textContent = userP;
  } else if (user === "Rock" && computerChoice[randomNu] === "Paper") {
    result.textContent = "Computer won!";
    computerP++;
    computerPoints.textContent = computerP;
  } else if (user === "Paper" && computerChoice[randomNu] === "Scissors") {
    result.textContent = "Computer won!";
    computerP++;
    computerPoints.textContent = computerP;
  } else if (user === "Scissors" && computerChoice[randomNu] === "Rock") {
    result.textContent = "Computer won!";
    computerP++;
    computerPoints.textContent = computerP;
  } else {
    result.textContent = "Draw";
  }
}

function winner(userP, computerP) {
  if (userP < computerP) {
    winnerDiv.textContent = "Computer Win!";
  } else if (computerP < userP) {
    winnerDiv.textContent = "User Win!";
  } else {
    winnerDiv.textContent = "Draw!";
  }

  result.textContent = " ";
  playAgain.style.display = "flex";
}

playAgain.addEventListener("click", function () {
  resetGame();
  playAgain.style.display = "none";
});

function resetGame() {
  playerChoiceDisplay.textContent = " ";
  computerChoiceDisplay.textContent = " ";
  result.textContent = " ";
  winnerDiv.textContent = "";
  userPoints.textContent = 0;
  computerPoints.textContent = 0;
  userP = 0;
  computerP = 0;
  rounds = 10;
}

btns.forEach((button) => {
  button.addEventListener("click", function (e) {
    if(rounds > 0){
      userChoice = e.target.textContent;
      game(userChoice);
      rounds--;
      }else{
      winner(userP, computerP)
      }
    });
  });





