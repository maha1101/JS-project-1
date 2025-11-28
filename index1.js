let time = 0;
let interval;

const textDisplay = document.getElementById("textDisplay").innerText.trim();
const inputArea = document.getElementById("inputArea");
const timerEl = document.getElementById("timer");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");

const startBtn = document.getElementById("startBtn");
const submitBtn = document.getElementById("submitBtn");

startBtn.addEventListener("click", startTest);
submitBtn.addEventListener("click", finishTest);

// Start typing test
function startTest() {
    inputArea.value = "";
    inputArea.disabled = false;

    submitBtn.disabled = false;

    time = 0;
    timerEl.textContent = "0s";
    wpmEl.textContent = "0";
    accuracyEl.textContent = "0%";

    clearInterval(interval);
    interval = setInterval(updateTimer, 1000);

    inputArea.focus();
}

// Update timer each second
function updateTimer() {
    time++;
    timerEl.textContent = time + "s";
}

// Finish test on submit
function finishTest() {
    clearInterval(interval);
    inputArea.disabled = true;
    submitBtn.disabled = true;

    const typed = inputArea.value.trim();
    const words = typed === "" ? 0 : typed.split(" ").length;

    const wpm = Math.round((words / time) * 60);
    wpmEl.textContent = isNaN(wpm) ? "0" : wpm;

    const accuracy = calculateAccuracy(textDisplay, typed);
    accuracyEl.textContent = accuracy + "%";
}

// Accuracy checking
function calculateAccuracy(original, typed) {
    if (typed.length === 0) return 0;

    let correct = 0;
    const minLen = Math.min(original.length, typed.length);

    for (let i = 0; i < minLen; i++) {
        if (typed[i] === original[i]) correct++;
    }

    return Math.round((correct / original.length) * 100);
}
