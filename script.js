let timer;
let isRunning = false;
let seconds = 0, minutes = 0, hours = 0;

function updateDisplay() {
  let h = String(hours).padStart(2, '0');
  let m = String(minutes).padStart(2, '0');
  let s = String(seconds).padStart(2, '0');
  document.getElementById("display").innerText = `${h}:${m}:${s}`;
}

function startStop() {
  if (!isRunning) {
    timer = setInterval(() => {
      seconds++;
      if (seconds == 60) { seconds = 0; minutes++; }
      if (minutes == 60) { minutes = 0; hours++; }
      updateDisplay();
    }, 1000);
    isRunning = true;
  } else {
    clearInterval(timer);
    isRunning = false;
  }
}

function reset() {
  clearInterval(timer);
  isRunning = false;
  seconds = 0; minutes = 0; hours = 0;
  updateDisplay();
  document.getElementById("laps").innerHTML = "";
}

function recordLap() {
  if (isRunning) {
    let lapTime = document.getElementById("display").innerText;
    let lapList = document.getElementById("laps");
    let lapItem = document.createElement("div");
    lapItem.innerText = "Lap: " + lapTime;
    lapList.appendChild(lapItem);
  }
}
