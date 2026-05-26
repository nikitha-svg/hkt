const sendSOS = (req, res) => {
  res.json({
    message: "SOS Sent Successfully"
  });
};

module.exports = {
  sendSOS
};