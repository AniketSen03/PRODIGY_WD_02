let timer;
let isRunning = false;
let seconds = 0;
let minutes = 0;
let hours = 0;
let lapCount = 0;

const display = document.getElementById('display');
const startStopBtn = document.getElementById('startStopBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const laps = document.getElementById('laps');

// Start / Stop functionality
startStopBtn.addEventListener('click', () => {
  if (!isRunning) {
    isRunning = true;
    startStopBtn.textContent = 'Pause';
    timer = setInterval(updateTime, 1000);
  } else {
    isRunning = false;
    startStopBtn.textContent = 'Start';
    clearInterval(timer);
  }
});

// Reset stopwatch
resetBtn.addEventListener('click', () => {
  clearInterval(timer);
  isRunning = false;
  seconds = minutes = hours = 0;
  lapCount = 0;
  display.textContent = '00:00:00';
  startStopBtn.textContent = 'Start';
  laps.innerHTML = '';
});

// Record lap
lapBtn.addEventListener('click', () => {
  if (isRunning) {
    lapCount++;
    const lapTime = display.textContent;
    const li = document.createElement('li');
    li.textContent = `Lap ${lapCount}: ${lapTime}`;
    laps.appendChild(li);
  }
});

// Update stopwatch time
function updateTime() {
  seconds++;
  if (seconds === 60) {
    seconds = 0;
    minutes++;
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }
  }

  const formattedTime = 
    `${hours.toString().padStart(2, '0')}:` +
    `${minutes.toString().padStart(2, '0')}:` +
    `${seconds.toString().padStart(2, '0')}`;

  display.textContent = formattedTime;
}
