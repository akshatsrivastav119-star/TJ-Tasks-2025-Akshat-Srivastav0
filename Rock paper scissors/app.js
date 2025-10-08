let userScore = 0;
let compScore = 0;
let countMoves = 10;
let gameOver = false;

const choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let userS  = document.querySelector("#userScore");
let compS = document.querySelector("#compScore");
let movesMsg = document.querySelector("#movesMsg");
let playBtn = document.querySelector("#again");
let moves = document.querySelector(".moves");

const genCompChoice = () => {
    const option = ["rock", "paper","scissors"];
    let idx = Math.floor(Math.random() * 3);
    return option[idx];
}

const showWin = (userWin,userChoice,compChoice) => {
    if(userWin == true){
        userScore++;
        msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        userS.innerText = userScore;
        msg.style.backgroundColor ="green";
    }else{
        compScore++;
        msg.innerText = `You lost, ${compChoice} beats your ${userChoice}`;
        compS.innerText = compScore;
        msg.style.backgroundColor ="red";
    }
}

const restart = () => {
    userScore = 0;
    compScore = 0;
    countMoves = 10;
    gameOver = false;
    playBtn.classList.add("hide");
    userS.innerText = 0;
    compS.innerText = 0;
    movesMsg.innerText = `You have only ${countMoves} moves`;
    msg.innerText = "Play your move";
    msg.style.backgroundColor = "#081b31";
    movesMsg.style.backgroundColor = "#081b31";
    moves.classList.remove("attach");
}
const drawgame = () => {
    msg.innerText = "Game is draw.Play again.";
    msg.style.backgroundColor ="#081b31";
}

const finalWinnner = () => {
    if(userScore === compScore){
        movesMsg.innerText = `Final match is draw`;
    }else if(userScore > compScore){
        movesMsg.innerText = `You have won the Game`;
        movesMsg.style.backgroundColor = "green";
    }else{
        movesMsg.innerText = `You have lost the Game`;
        movesMsg.style.backgroundColor = "red";
    }
    playBtn.classList.remove("hide");
    moves.classList.add("attach");
    gameOver = true;
}
const playGame = (userChoice) => {
    //generate comp choice
    const compChoice = genCompChoice();
    if(userChoice === compChoice){
        //draw game
        drawgame();
    }else{
        let userWin = true;
        if(userChoice === "rock"){
            //comp = scissors or paper
            userWin = compChoice == "paper"? false:true;
        }else if(userChoice === "paper"){
            //comp = scissors or rock
            userWin = compChoice == "scissors"? false:true;
        }else if(userChoice === "scissors"){
            //comp = rock or paper
            userWin = compChoice == "rock"? false:true;
        }

        showWin(userWin,userChoice,compChoice);
    }
};
choices.forEach((choice) =>{
    choice.addEventListener("click",() => {
        if(gameOver){
            return;
        }
        const userChoice = choice.getAttribute("id");
        countMoves--;
        if(countMoves === 0){
            movesMsg.innerText = `You have only ${countMoves} moves left`;
            finalWinnner();
        }else{
            movesMsg.innerText = `You have only ${countMoves} moves left`;
        }
        playGame(userChoice);
    });
})

playBtn.addEventListener("click",restart);