

function getComputerChoice(){

let number = Math.floor(Math.random() * 3)


if(number ===0){
        return 'rock'
}else if(number ===1){
        return 'paper'
}else if (number===2) {
        return 'scissors'
    }}



function playGame(){
let humanScore = 0
let computerScore = 0

    let rockButton= document.querySelector('#rock')
    let paperButton = document.querySelector('#paper')
    let scissorsButton = document.querySelector('#scissors')
    let results = document.querySelector('#results')
    paperButton.addEventListener('click' ,function(){
        playRound('paper', getComputerChoice())
    })
    scissorsButton.addEventListener('click' ,function(){
            playRound('scissors',getComputerChoice())
    })
    rockButton.addEventListener('click', function(){
            playRound('rock', getComputerChoice())
    })

function playRound(humanChoice, computerChoice) {

if (humanChoice === computerChoice) {
    results.textContent ='its a tie '

} else if (
    (humanChoice === 'rock' && computerChoice === 'scissors') ||
    (humanChoice === 'paper' && computerChoice === 'rock') ||
    (humanChoice === 'scissors' && computerChoice === 'paper')
) {
    results.textContent= `You win ${humanChoice} beats ${computerChoice}`
    humanScore++;

} else {
    results.textContent = `You lose! ${computerChoice} beats ${humanChoice}`
    computerScore++;
}}
 
       

}
 

   
        
playGame();







