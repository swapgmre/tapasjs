/**
 * The Rock 🪨, Paper 🧻, or Scissors ✂️ Game
 * This game will be played between the computer and human. Once Human will select Rock, Paper, or Scissors and in the next turn the computer will select Rock, Paper, or Scissors.
 * The Winner will be selected based on these rules:
 * - Rock can Break Scissors => Rock Wins
 * - Paper can wrap Rock => paper Wins
 * - Scissors can cut Paper => Scissors Wins
 * Ask the input from user and randomly select a computer selection to continue the game.
 */

// Assumptions
// 1. We have to prompt the user to get their inputs.
// 2. The Computer's selection will be random
// 3. We have to compare user and computer's choice
// 4. We  need to anounce the winner.
// 5. After the winner announcement, we may want to ask the user to play again or quit from the game.

function rockPaperScissorsGame() {
  console.log("Getting Started With the Rock, Paper, Scissors Game");

  const userChoicePrompt = prompt("Enter Rock, Paper, or Scissors");
  if (!userChoicePrompt) {
    console.log("No input received.Game aborted.");
    return
  }


  let userChoice = userChoicePrompt.toLowerCase();


  const randomNumber = Math.floor(Math.random() * 3) + 1;

  let computerChoice;

  switch (randomNumber) {
    case 1:
      computerChoice = "rock"
      break;
    case 2:
      computerChoice = "paper"
      break;
    case 3:
      computerChoice = "scissors"
      break;
  }

  console.log("User Selected", userChoice);
  console.log("Computer Selected", computerChoice);

  if ((userChoice === "rock" && computerChoice === "scissors") || (userChoice === "paper" && computerChoice === "rock") || (userChoice === "scissors" && computerChoice === "paper")) {
    console.log("User Wins!! Yay!!")
  } else if (userChoice === computerChoice) {
    console.log("It's a Tie !!")
  } else if
    ((userChoice === "rock" && computerChoice === "paper") || (userChoice === "paper" && computerChoice === "scissors") || (userChoice === "scissors" && computerChoice === "rock")) {
    console.log("Oh ho... Computer Wins!!")
  } else {
    console.log("Please check the input, we did not understand it!")
  }

  const playAgainPrompt = prompt("Do you want to play Again? (yes/no) ");
  const playAgain = playAgainPrompt ? playAgainPrompt.toLocaleLowerCase() : "no";

  if (playAgain === "yes") {
    rockPaperScissorsGame();
  } else {
    console.log("Thanks for Playing see you next time")
  }



}



rockPaperScissorsGame();