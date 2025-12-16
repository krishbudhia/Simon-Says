let gameSeq = [];
let userSeq = [];
let btns = ["red", "yellow", "green", "purple"];
let highScore = 0;

let started = false;
let level = 0;
let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
  if (started == false) {
    console.log("game started");
    started = true;

    levelUp();
  }
});

function btnFlash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250);
}

function levelUp() {
  userSeq = [];
  level++;
  h2.style.color = "Black";
  h2.innerText = `Level ${level}`;
  let randInx = Math.floor(Math.random() * 4.2);
  let randColor = btns[randInx];
  let randbtn = document.querySelector(`.${randColor}`);

  gameSeq.push(randColor);
  console.log(gameSeq);
  btnFlash(randbtn);
}

function checkAns(idx) {
  if (userSeq[idx] == gameSeq[idx]) {
    if (userSeq.length == gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    if (level >= highScore) {
      highScore = level;
    }
    h2.innerHTML = `Game Over! Your Score was <b> ${level} </b> <br> Press any key to start <br> <u> Your High score is ${highScore} </u>`;
    h2.style.color = "Red";
    body = document.querySelector("body");
    windFlash(body);
    reset();
  }
}

function btnPress() {
  let btn = this;
  btnFlash(btn);
  let userColor = btn.getAttribute("id");
  userSeq.push(userColor);

  checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
  btn.addEventListener("click", btnPress);
}

function reset() {
  started = false;
  level = 0;
  gameSeq = [];
  userSeq = [];
}
function windFlash(body) {
  body.classList.add("wrongFlash");
  setTimeout(function () {
    body.classList.remove("wrongFlash");
  }, 250);
}
