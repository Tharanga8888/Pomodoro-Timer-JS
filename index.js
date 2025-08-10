const timerDisplay = document.getElementById("timer");
const sessionLabel = document.getElementById("sessionLabel");
const cycleCountEl = document.getElementById("cycleCount");
const themeToggle = document.getElementById("themeToggle");
const workInput = document.getElementById("workInput");
const breakInput = document.getElementById("breakInput");
const beep = document.getElementById("beep");

const fgCircle = document.querySelector(".fg");
const RADIUS = 70;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
fgCircle.style.strokeDasharray = `${CIRCUMFERENCE}`;
fgCircle.style.strokeDashoffset = `${CIRCUMFERENCE}`;

let isRunning = false;
let isWorkSession = true;
let timer = null;
let timeLeft = 25 * 60;
let totalTime = timeLeft;
let cycleCount = 0;

function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const progress = timeLeft / totalTime;
  fgCircle.style.strokeDashoffset = CIRCUMFERENCE * (1 - progress);
}

function startTimer() {
  if (isRunning) return;

  totalTime = isWorkSession ? +workInput.value * 60 : +breakInput.value * 60;
  if (isNaN(totalTime) || totalTime <= 0) return alert("Enter valid durations!");

  if (timeLeft <= 0 || timeLeft > totalTime) {
    timeLeft = totalTime;
  }

  isRunning = true;

  timer = setInterval(() => {
    timeLeft--;
    updateDisplay();

    if (timeLeft <= 0) {
      clearInterval(timer);
      beep.play();
      isRunning = false;

      if (isWorkSession) {
        cycleCount++;
        cycleCountEl.textContent = `Cycles Completed: ${cycleCount}`;
      }

      isWorkSession = !isWorkSession;
      sessionLabel.textContent = isWorkSession ? "Work Time" : "Break Time";
      timeLeft = (isWorkSession ? +workInput.value : +breakInput.value) * 60;
      updateDisplay();
      startTimer();
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  isWorkSession = true;
  timeLeft = +workInput.value * 60;
  sessionLabel.textContent = "Work Time";
  updateDisplay();
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
}

// Initial display
updateDisplay();
themeToggle.addEventListener("click", toggleTheme);
