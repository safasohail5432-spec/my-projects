let timer;
function startTimer() {
  let time = document.getElementById('timeInput').value || 10;
  clearInterval(timer);
  timer = setInterval(() => {
    document.getElementById('timerDisplay').textContent = time;
    if (time <= 0) clearInterval(timer);
    time--;
  }, 1000);
}

