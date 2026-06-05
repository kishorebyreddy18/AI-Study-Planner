let timerInterval;
let time = 25 * 60;

function generatePlan() {
  let subjects = document.getElementById("subjects").value.split(",");
  let days = document.getElementById("days").value;
  let hours = document.getElementById("hours").value;
  let result = document.getElementById("result");

  if (subjects.length === 0 || days === "" || hours === "") {
    result.innerHTML = "<p>Please fill all fields.</p>";
    return;
  }

  document.getElementById("progressBar").value = 100;

  let output = "<h2>Your AI Study Plan</h2>";

  for (let i = 1; i <= days; i++) {
    let subject = subjects[(i - 1) % subjects.length].trim();

    output += `
      <div class="card">
        <h3>Day ${i}</h3>
        <p><b>Subject:</b> ${subject}</p>
        <p><b>Study Time:</b> ${hours} hours</p>
        <p><b>Task:</b> Revise concepts + solve practice questions</p>
      </div>
    `;
  }

  output += `
    <h3>AI Suggestions</h3>
    <ul>
      <li>Study difficult subjects first.</li>
      <li>Take 10-minute breaks after every 50 minutes.</li>
      <li>Revise previous topics daily.</li>
    </ul>
  `;

  result.innerHTML = output;
}

function startTimer() {
  clearInterval(timerInterval);

  timerInterval = setInterval(function() {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    document.getElementById("timer").innerHTML =
      minutes + ":" + (seconds < 10 ? "0" : "") + seconds;

    time--;

    if (time < 0) {
      clearInterval(timerInterval);
      alert("Study Session Completed!");
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}

function resetTimer() {
  clearInterval(timerInterval);
  time = 25 * 60;
  document.getElementById("timer").innerHTML = "25:00";
}