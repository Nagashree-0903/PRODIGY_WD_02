// Get HTML elements

const display = document.getElementById("display");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");

const lapList = document.getElementById("lapList");
const lapCount = document.getElementById("lapCount");


// Stopwatch variables

let startTime = 0;

let elapsedTime = 0;

let timerInterval = null;

let running = false;

let lapNumber = 0;

let lastLapTime = 0;


// Format time

function formatTime(time) {

    let milliseconds = Math.floor((time % 1000) / 10);

    let totalSeconds = Math.floor(time / 1000);

    let seconds = totalSeconds % 60;

    let totalMinutes = Math.floor(totalSeconds / 60);

    let minutes = totalMinutes % 60;

    let hours = Math.floor(totalMinutes / 60);


    hours = String(hours).padStart(2, "0");

    minutes = String(minutes).padStart(2, "0");

    seconds = String(seconds).padStart(2, "0");

    milliseconds = String(milliseconds).padStart(2, "0");


    return `${hours}:${minutes}:${seconds}.${milliseconds}`;
}


// Update display

function updateDisplay() {

    display.innerHTML =
        formatTime(elapsedTime)
            .replace(".", "<span>.</span>");

}


// Start stopwatch

startBtn.addEventListener("click", function () {

    if (!running) {

        startTime = Date.now() - elapsedTime;

        timerInterval = setInterval(function () {

            elapsedTime = Date.now() - startTime;

            updateDisplay();

        }, 10);

        running = true;

        startBtn.innerHTML = "▶ Running";

    }

});


// Pause stopwatch

pauseBtn.addEventListener("click", function () {

    if (running) {

        clearInterval(timerInterval);

        running = false;

        startBtn.innerHTML = "▶ Start";

    }

});


// Lap button

lapBtn.addEventListener("click", function () {

    if (!running && elapsedTime === 0) {

        return;

    }


    lapNumber++;


    // Calculate current lap duration

    let currentLapTime =
        elapsedTime - lastLapTime;


    lastLapTime = elapsedTime;


    // Create lap element

    const lapItem = document.createElement("div");

    lapItem.className = "lap-item";


    lapItem.innerHTML = `

        <span class="lap-number">
            Lap ${lapNumber}
        </span>

        <span class="lap-time">
            ${formatTime(currentLapTime)}
        </span>

    `;


    // Add newest lap at the top

    lapList.prepend(lapItem);


    // Update lap count

    lapCount.innerText =
        `${lapNumber} ${lapNumber === 1 ? "Lap" : "Laps"}`;

});


// Reset stopwatch

resetBtn.addEventListener("click", function () {

    clearInterval(timerInterval);


    elapsedTime = 0;

    startTime = 0;

    running = false;

    lapNumber = 0;

    lastLapTime = 0;


    updateDisplay();


    startBtn.innerHTML = "▶ Start";


    lapList.innerHTML = `

        <div class="empty">
            No lap times recorded yet.
        </div>

    `;


    lapCount.innerText = "0 Laps";

});


// Initial display

lapList.innerHTML = `

    <div class="empty">
        No lap times recorded yet.
    </div>

`;

updateDisplay();