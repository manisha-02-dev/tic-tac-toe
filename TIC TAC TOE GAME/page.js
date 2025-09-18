// when we are developing game there are two player and we see how many winning pattern are there. 
// we have 8 winning pattern which are 0,1,2  3,4,5  6,7,8  0,3,6  1,4,7  2,5,8  0,4,8  2,4,6 
//there should be 9 individual boxes, when we click it should be either X 0r O. we using button inside of div as it should perform task when it is clicked
// text-align: center; this will move the text in center

let boxes = document.querySelectorAll(".box");
let resetBtn = document .querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; //playerX, playerO

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

//create resetgame function
const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
    // when reset button is clicked it will hide the message
}
boxes.forEach((box) => {
    box.addEventListener("click", () =>{
        if(turnO){
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
          box.disabled = true;

          checkWinner();
          
    });
});

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true; //this is used to disable the button click once the winner is found
    }
}

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false; //this is used to enable the button , when new game is started.
        box.innerText = ""; //to empty the boxes
    }
}
//we are storing pos1Val inside winner
const showWinner = (winner) => {
    msg.innerText = `🥳Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

// const checkWinner = () =>{
//      for (let pattern of winPatterns){
//          let pos1Val = boxes[pattern[0]].innerText;
//          let pos2Val = boxes[pattern[1]].innerText;
//          let pos3Val = boxes[pattern[2]].innerText;

//          if(pos1Val != "" && pos2Val !="" && pos3Val !="") {
//            if (pos1Val == pos2Val && pos2Val == pos3Val){
//                console.log("winner", pos1Val);
//                showWinner(pos1Val);
//            }
//          }
//      }
// };

const checkWinner = () => {
    let winnerFound = false;

    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                console.log("winner", pos1Val);
                showWinner(pos1Val);
                winnerFound = true;
                break; // stop checking once winner is found
            }
        }
    }

    // ✅ If no winner, check for draw
    if (!winnerFound) {
        let isDraw = true;
        boxes.forEach((box) => {
            if (box.innerText === "") {
                isDraw = false; // still empty boxes left
            }
        });

        if (isDraw) {
            msg.innerText = "😅 It's a Draw!";
            msgContainer.classList.remove("hide");
        }
    }
};


newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);

