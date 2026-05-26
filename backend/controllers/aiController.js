const runAI = (req, res) => {
  const levels = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];

  const result = levels[Math.floor(Math.random() * levels.length)];

  res.json({
    severity: result
  });
};

module.exports = {
  runAI
};