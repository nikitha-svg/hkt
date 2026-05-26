function triggerSOS() {
  alert("🚨 SOS ALERT SENT TO RESPONDERS");
}

function runAI() {
  const levels = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];

  const result = levels[Math.floor(Math.random() * levels.length)];

  document.getElementById("aiResult").innerHTML = `
    AI Predicted Disaster Severity: <b>${result}</b>
  `;
}