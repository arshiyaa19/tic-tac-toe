let boxes = document.querySelectorAll(".box")
let resetbtn = document.querySelector(".reset")
let newgamebtn = document.querySelector("#newgame")
let msgcontainer = document.querySelector(".msg-container")
let msg = document.querySelector("#msg")
let turnO = true;
let winningLine = document.querySelector(".winning-line");

const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]
]
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O"
            turnO = false;
        } else {
            box.innerText = "X"
            turnO = true;
        }
        box.disabled = true;
        checkWinner();

    })
})
const resetgame = () => {
    turnO = true;
    enableboxes();
    msgcontainer.classList.add("hide")
    winningLine.style.display = "none";
}
const disablebox = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
}
const enableboxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = ""
    }
}
const showWinner = (Winner) => {
    msg.innerText = `Congartulations ,The Winner is ${Winner}`;
    msgcontainer.classList.remove("hide");
    disablebox();
}


const drawLine = (pattern) => {

    winningLine.style.display = "block";

    // Reset previous styles
    winningLine.style.width = "100%";
    winningLine.style.height = "5px";
    winningLine.style.left = "0";
    winningLine.style.top = "0";
    winningLine.style.transform = "none";

    // Horizontal lines
    if (pattern[0] === 0 && pattern[1] === 1) {
        winningLine.style.top = "16.5%";
    }
    else if (pattern[0] === 3) {
        winningLine.style.top = "50%";
    }
    else if (pattern[0] === 6) {
        winningLine.style.top = "83.5%";
    }

    // Vertical lines
    else if (pattern[0] === 0 && pattern[1] === 3) {
        winningLine.style.width = "5px";
        winningLine.style.height = "100%";
        winningLine.style.left = "16.5%";
    }
    else if (pattern[0] === 1) {
        winningLine.style.width = "5px";
        winningLine.style.height = "100%";
        winningLine.style.left = "50%";
    }
    else if (pattern[0] === 2 && pattern[1] === 5) {
        winningLine.style.width = "5px";
        winningLine.style.height = "100%";
        winningLine.style.left = "83.5%";
    }

    // Diagonal: [0,4,8]
    else if (pattern[0] === 0 && pattern[1] === 4) {
        winningLine.style.width = "140%";
        winningLine.style.left = "-20%";
        winningLine.style.top = "50%";
        winningLine.style.transform = "rotate(45deg)";
    }

    // Diagonal: [2,4,6]
    else if (pattern[0] === 2 && pattern[1] === 4 && pattern[2] === 6) {
        winningLine.style.width = "140%";
        winningLine.style.left = "-20%";
        winningLine.style.top = "50%";
        winningLine.style.transform = "rotate(-45deg)";
    }
};


const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1val = boxes[pattern[0]].innerHTML
        let pos2val = boxes[pattern[1]].innerHTML
        let pos3val = boxes[pattern[2]].innerHTML
        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                console.log("winner", pos1val)
                showWinner(pos1val);
                drawLine(pattern);
                return;

            }
        }
    }

}
resetbtn.addEventListener("click", resetgame);
newgamebtn.addEventListener("click", resetgame);