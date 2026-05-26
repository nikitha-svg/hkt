const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const incidentRoutes = require("./routes/incidents");
const sosRoutes = require("./routes/sos");
const responderRoutes = require("./routes/responders");
const aiRoutes = require("./routes/ai");

app.use("/api/incidents", incidentRoutes);
app.use("/api/sos", sosRoutes);
app.use("/api/responders", responderRoutes);
app.use("/api/ai", aiRoutes);

app.get("/", (req, res) => {
  res.send("AEGISNET Backend Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});