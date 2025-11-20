let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#resetGame");
let newGamebtn = document.querySelector("#newGame");
let msgcontainer = document.querySelector(".msgcontainer");
let msg = document.querySelector("#msg");

let turn0 = true;

let winpattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turn0 === true) {
            box.innerText = "x";
            turn0 = false;
        } else {
            box.innerText = "o";
            turn0 = true;
        }
        box.disabled = true; // Disable the box to prevent overwriting
        checkwinner(); // Check for a winner or draw
    });
});

const showWinner = (winner) => {
    msg.innerText = `Congratulations, the winner is ${winner}`;
    msgcontainer.classList.remove("hide"); // Display the winner message
    disableAllBoxes(); // Prevent further moves
};

const checkwinner = () => {
    for (let pattern of winpattern) {
        let pos1value = boxes[pattern[0]].innerText;
        let pos2value = boxes[pattern[1]].innerText;
        let pos3value = boxes[pattern[2]].innerText;

        // Check if all positions in the pattern have the same non-empty value
        if (pos1value && pos1value === pos2value && pos2value === pos3value) {
            showWinner(pos1value);
            return; // Stop further checks after finding a winner
        }
    }

    // Check for a draw (all boxes are filled and no winner)
    if (Array.from(boxes).every((box) => box.innerText !== "")) {
        // Array.from(boxes) converts the NodeList of boxes (which you got from document.querySelectorAll(".box")) into an array.
        showDraw();
    }
};

const showDraw = () => {
    msg.innerText = "It's a draw!";
    msgcontainer.classList.remove("hide");
};

// Disable all boxes to prevent further moves after game ends
const disableAllBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    });
};
resetbtn.addEventListener("click", resetGame);

// New game button functionality (same as reset)
newGamebtn.addEventListener("click", resetGame);

// Function to reset the game
function resetGame() {
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    });
    msg.innerText = "";
    msgcontainer.classList.add("hide");
    turn0 = true; // Reset turn to 'X'
}