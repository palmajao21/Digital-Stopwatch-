let timer = null;
let elapsed = 0;
let running = false;

function updateDisplay() {
    let total = elapsed;

    const hrs = Math.floor(total / 3600000);
    total %= 3600000;

    const mins = Math.floor(total / 60000);
    total %= 60000;

    const secs = Math.floor(total / 1000);

    document.getElementById("hours").innerText = String(hrs).padStart(2, '0');
    document.getElementById("minutes").innerText = String(mins).padStart(2, '0');
    document.getElementById("seconds").innerText = String(secs).padStart(2, '0');
}

function startTimer() {
    if (running) return;
    running = true;

    let startTime = Date.now() - elapsed;

    timer = setInterval(() => {
        elapsed = Date.now() - startTime;
        updateDisplay();
    }, 200);
}

function stopTimer() {
    clearInterval(timer);
    running = false;
}

function pauseTimer() {
    clearInterval(timer);
    running = false;
}

function resetTimer() {
    clearInterval(timer);
    running = false;
    elapsed = 0;
    updateDisplay();
    document.getElementById("lapList").innerHTML = "";
}

function addLap() {
    let hrs = document.getElementById("hours").innerText;
    let mins = document.getElementById("minutes").innerText;
    let secs = document.getElementById("seconds").innerText;

    const lapList = document.getElementById("lapList");
    const li = document.createElement("li");
    li.textContent = `Lap: ${hrs}:${mins}:${secs}`;
    lapList.appendChild(li);
}
