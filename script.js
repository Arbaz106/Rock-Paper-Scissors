

function getComputerChoice(){

let number = Math.floor(Math.random() * 3)


    if(number ===0){
        return 'rock'
}else if(number ===1){
        return 'paper'
}else if (number===2) {
    return 'scissors'
}
}


function getHumanChoice(){

let input = prompt('Enter your choice ')

    return input

}


function playGame(){
let humanScore = 0
let computerScore = 0

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();


if (humanChoice === computerChoice) {
    console.log("It's a tie!");

} else if (
    (humanChoice === 'rock' && computerChoice === 'scissors') ||
    (humanChoice === 'paper' && computerChoice === 'rock') ||
    (humanChoice === 'scissors' && computerChoice === 'paper')
) {
    console.log(`You win! ${humanChoice} beats ${computerChoice}`);
    humanScore++;

} else {
    console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
    computerScore++;
}}

  
for(let i = 1;i <=5 ;i++){

const humanSelection= getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);

}
 


    console.log(humanScore ,computerScore)
        if (humanScore > computerScore){
            console.log('human win')
        }else if (computerScore > humanScore) {
            console.log('computer wins')

        }else if(humanScore === computerScore){
                    console.log('its a tie ')
        }
        }
playGame();









