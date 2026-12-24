let boxes=document.querySelectorAll(".boxes");
let resetBtn=document.querySelector("#btn");
let newBtn=document.querySelector("#newbtn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turn0 = true;
let count=0;//abhi player played o 
// kitna winning conditions hai 
const winPatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
]; 
const resetGame = () => {
    turn0 =true;
    count=0;
    enableBoxes();
    msgContainer.classList.add("hide");

};
boxes.forEach((boxes)=>{ // each box me
    boxes.addEventListener("click",()=>{ //ye events hongee 
        if (turn0) {
            boxes.innerText="0";
            turn0 = false;
        } else {
            boxes.innerText ="X";
            turn0 = true;
        }
        boxes.disabled = true;
        count++;

        const isWinner = checkWinner();

        if (count === 9 && !isWinner){
            showTie();
        }
    });
})

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled=true;
    }
};

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled=false;
        box.innerText= "";
    }
};
const showWinner = (Winner) => {
    msg.innerText =`Congratulations! Winner is ${Winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const showTie = () => {
    msg.innerText = `It's a tie! Game Draw.`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};
const checkWinner = () => {
    for ( let pattern of winPatterns){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val!= "" && pos2val!= "" && pos3val!=
        ""){
            if (pos1val=== pos2val && pos2val === pos3val){
               console.log("Winnerr",pos1val);
                showWinner(pos1val); 
                return true;
            }
        }
    }
    return false;
};
newBtn.addEventListener("click",resetGame);

resetBtn.addEventListener("click",resetGame); 

