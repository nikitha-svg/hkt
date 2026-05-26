const getResponders = (req, res) => {
  res.json([
    {
      name: "Ambulance Unit 7",
      status: "Active"
    }
  ]);
};

module.exports = {
  getResponders
};