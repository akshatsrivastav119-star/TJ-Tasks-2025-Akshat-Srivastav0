let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGamebtn = document.querySelector("#newGameBtn");
let messageContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let drawmsg  = document.querySelector(".draw");
let turnO = true;   //false = playerX, true = playerO

const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
 let count = 0;
const enableBtn = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}
const resetGame = () => {
    turnO = true;
    count = 0;
    enableBtn();
    messageContainer.classList.add("hide");
    drawmsg.classList.add("draw");
}

boxes.forEach((box) => {
    box.addEventListener("click",()=>{

        if(turnO === true){
            turnO = false;
            box.innerText = "O";
        }else{
            turnO = true;
            box.innerText = "X";
        }
        box.disabled = true;
        let newWin = checkWinner();
        count++;
        if(count === 9 && !newWin){
            drawmsg.classList.remove("draw");
            disabledBtn();
        }
    });
});

const disabledBtn = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}
const showWinner = (winner) => {
    msg.innerText = `Congratulations,Winner is player${winner}`;
    messageContainer.classList.remove("hide");
    disabledBtn();
}

const checkWinner=()=>{
    for(let pattern of winPattern){
       let pos1Val = boxes[pattern[0]].innerText;
       let pos2Val = boxes[pattern[1]].innerText;
       let pos3Val = boxes[pattern[2]].innerText;

       if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
        if(pos1Val === pos2Val && pos2Val === pos3Val){
            console.log("Winner of the game is player",pos1Val);
            showWinner(pos1Val);
            return true;
        }
       }
    }
    return false;
}
newGamebtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);
