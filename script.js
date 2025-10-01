let milliseconds = 0,
  seconds = 0,
  minutes = 0,
  hours = 0;
let timer = null;

// Update time function
function updateTime() {
  milliseconds += 10;
  if (milliseconds === 1000) {
    milliseconds = 0;
    seconds++;
  }
  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes === 60) {
    minutes = 0;
    hours++;
  }

  // Format time
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  let ms = milliseconds.toString().padStart(3, "0");

  document.getElementById("display").innerText = `${h}:${m}:${s}.${ms}`;
}

// Start Button
document.getElementById("start").onclick = function () {
  if (timer !== null) return; // prevent multiple timers
  timer = setInterval(updateTime, 10);
};

// Stop Button
document.getElementById("stop").onclick = function () {
  clearInterval(timer);
  timer = null;
};

// Reset Button
document.getElementById("reset").onclick = function () {
  clearInterval(timer);
  timer = null;
  milliseconds = seconds = minutes = hours = 0;
  document.getElementById("display").innerText = "00:00:00.000";
};

// Theme Toggle (checkbox switch)
document.getElementById("themeToggle").onchange = function () {
  if (this.checked) {
    document.body.classList.remove("dark");
    document.body.classList.add("light");
  } else {
    document.body.classList.remove("light");
    document.body.classList.add("dark");
  }
};

// Default theme = dark
document.body.classList.add("dark");
