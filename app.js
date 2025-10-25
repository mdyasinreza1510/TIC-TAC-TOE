let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset_btn");
let newgame = document.querySelector("#rst-btn");
let msgcont = document.querySelector(".msg-cont");
let msg = document.querySelector("#msg");
let turnO = true;
let count = 0;
let winnerfound = false;

const winners = [
  [0, 1, 2],
  [0, 3, 6],
  [3, 4, 5],
  [6, 7, 8],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    count++;
    if (checkwinner()) {
      return;
    }
    checkdraw();
  });
});

const disboxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableboxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const checkwinner = () => {
  for (win of winners) {
    let pos1 = boxes[win[0]].innerText;
    let pos2 = boxes[win[1]].innerText;
    let pos3 = boxes[win[2]].innerText;
    if (pos1 != "" && pos2 != "" && pos3 != "") {
      if (pos1 === pos2 && pos2 === pos3) {
        console.log("WINNER", pos1);
        showwinner(pos1);
        winnerfound = true;
        return true;
      }
    }
  }
  return false;
};

const showwinner = (winner) => {
  msg.innerText = `CONGRATULATIONS WINNER IS "${winner}"`;
  msg.style.color = "#211832";
  msgcont.classList.remove("hide");
  disboxes();
};

const checkdraw = () => {
  if (count == 9 && !winnerfound) {
    showdraw();
  }
};

const showdraw = () => {
  msg.innerText = "ITS A DRAW 💔";
  msg.style.color = "#211832";
  msgcont.classList.remove("hide");
  disboxes();
};

const resetgame = () => {
  turnO = true;
  enableboxes();
  msgcont.classList.add("hide");
  count = 0;
  winnerfound = false;
};

newgame.addEventListener("click", resetgame);
resetbtn.addEventListener("click", resetgame);
