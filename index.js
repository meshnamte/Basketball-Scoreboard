let homescoreEl = document.getElementById("homescore");
let guestscoreEl = document.getElementById("guestscore");

let homescore = 0;
function homescore1() {
  homescore += 1;
  homescoreEl.textContent = homescore;
}

function homescore2() {
  homescore += 2;
  homescoreEl.textContent = homescore;
}

function homescore3() {
  homescore += 3;
  homescoreEl.textContent = homescore;
}


let guestscore = 0;
function guestscore1() {
  guestscore += 1;
  guestscoreEl.textContent = guestscore;
}

function guestscore2() {
  guestscore += 2;
  guestscoreEl.textContent = guestscore;
}

function guestscore3() {
  guestscore += 3;
  guestscoreEl.textContent = guestscore;
}

function reset() {
  homescore = 0;
  guestscore = 0;
  homescoreEl.textContent = homescore;
  guestscoreEl.textContent = guestscore;
}