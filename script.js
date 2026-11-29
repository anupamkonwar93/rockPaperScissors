console.log("Hello World");

let humanScore = 0;
let computerScore = 0;

const rock = [0, "Rock!"];
const paper = [1, "Paper!"];
const scissor = [2, "Scissor!"];

function getComputerChoice() {
  let ranNum = Math.random() * 90;
  if (ranNum < 30) {
    return rock;
  } else if (ranNum >= 30 && ranNum < 60) {
    return paper;
  } else {
    return scissor;
  }
}

function getHumanChoice() {
  let humanC = Number(prompt("Type 0 for ROCK ... type 1 for PAPER ... or type 2 for SCISSORS"));
  
  if (humanC === 0) {
    return rock;
  } else if (humanC === 1) {
    return paper;
  } else {
    return scissor;
  }
}

function playGame() {
  function playRound(humanChoice, computerChoice) {
    if (humanChoice[0] === computerChoice[0]) {
      return "Mama Mia ! Its a TIE";
    } else if ((humanChoice[0] - computerChoice[0] + 3) % 3 === 1) {
      humanScore++;
      return `You win! ${humanChoice[1]} beats ${computerChoice[1]}`;
    } else {
      computerScore++;
      return `You lose! ${computerChoice[1]} beats ${humanChoice[1]}`;
    }
  }

// this are the new instructiom from the odin projects REVISITING ROCK PAPER SCISSOR
// creating 3 buttons one for each section 
const btn1 = document.createElement("Button");
const btn2 = document.createElement("Button");
const btn3 = document.createElement("Button");
btn1.textContent = "Rock";
btn2.textContent = "Paper";
btn3.textContent = "Scissors";
document.body.appendChild(btn1);
document.body.appendChild(btn2);
document.body.appendChild(btn3);
// buttons added above 
// now Add an event listener to the buttons that call your playRound function with the correct playerSelection every time a button is clicked
  btn1.addEventListener("click", () => {
  let roundResult = playRound(rock, getComputerChoice());
   resultDiv.textContent =`\n ${roundResult} -> You: ${humanScore} | Computer: ${computerScore}`;
});

btn2.addEventListener("click", () => {
  let roundResult = playRound(paper, getComputerChoice());
   resultDiv.textContent =`\n ${roundResult} -> You: ${humanScore} | Computer: ${computerScore}`;
});

btn3.addEventListener("click", () => {
  let roundResult = playRound(scissor, getComputerChoice());
   resultDiv.textContent =`\n ${roundResult} -> You: ${humanScore} | Computer: ${computerScore}`;
});

// 2.3 
   const resultDiv = document.createElement("div");
   document.body.appendChild(resultDiv)

// end

  // Loop 5 times, getting fresh inputs and choices on each round
  // for (let i = 0; i < 5; i++) {
  //   console.log(`--- Round ${i + 1} ---`);
  //   const humanSelection = getHumanChoice();
  //   const computerSelection = getComputerChoice();
  //   console.log(playRound(humanSelection, computerSelection));
  // }

  // Log final scores after all 5 rounds finish
  //console.log(`\n ${roundResult} -> You: ${humanScore} | Computer: ${computerScore}`);
}

// Call the main function to start playing
playGame();