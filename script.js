// DOM Elements
const timerDisplay = document.getElementById('timer-display');
const hoursInput = document.getElementById('hours');
const minutesInput = document.getElementById('minutes');
const secondsInput = document.getElementById('seconds');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');
const messageBox = document.getElementById('message-box');

// State
let timerInterval = null;
let totalSeconds = 0;

// Start or Resume Timer
function startTimer() {
    // Only read from inputs if the timer isn't already running/paused with time left
    if (totalSeconds === 0) {
        const h = parseInt(hoursInput.value) || 0;
        const m = parseInt(minutesInput.value) || 0;
        const s = parseInt(secondsInput.value) || 0;
        totalSeconds = h * 3600 + m * 60 + s;
        if (totalSeconds <= 0) {
            showMessage("Please set a time greater than zero.");
            return;
        }
    }

    hideMessage();
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        totalSeconds--;
        updateDisplay();
        if (totalSeconds <= 0) {
            clearInterval(timerInterval);
            timerFinished();
        }
    }, 1000);
    toggleControls(true);
}

// Pause Timer
function stopTimer() {
    clearInterval(timerInterval);
    toggleControls(false);
}

// Reset Timer
function resetTimer() {
    clearInterval(timerInterval);
    totalSeconds = 0;
    hoursInput.value = minutesInput.value = secondsInput.value = '';
    updateDisplay();
    toggleControls(false);
    hideMessage();
}

// Update Display
function updateDisplay() {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    timerDisplay.textContent =
        `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function timerFinished() {
    showMessage("Time's up!");
    playAlarmSound();
    toggleControls(false);
    totalSeconds = 0; // Ready for a new timer
}

// UI helpers
function toggleControls(isRunning) {
    startBtn.disabled = isRunning;
    stopBtn.disabled = !isRunning;
    hoursInput.disabled = isRunning;
    minutesInput.disabled = isRunning;
    secondsInput.disabled = isRunning;
}
function showMessage(text) {
    messageBox.textContent = text;
    messageBox.classList.remove('hidden');
}
function hideMessage() {
    messageBox.classList.add('hidden');
}
function playAlarmSound() {
    if (typeof Tone !== 'undefined' && Tone.context.state !== 'running') {
        Tone.start();
    }
    const synth = new Tone.Synth().toDestination();
    const now = Tone.now();
    synth.triggerAttackRelease("C5", "8n", now);
    synth.triggerAttackRelease("G5", "8n", now + 0.2);
    synth.triggerAttackRelease("C5", "8n", now + 0.4);
}

// Events
startBtn.addEventListener('click', () => {
    if (typeof Tone !== 'undefined' && Tone.context.state !== 'running') {
        Tone.start().then(startTimer);
    } else {
        startTimer();
    }
});
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

// Init
updateDisplay();