const express = require("express");
const router = express.Router();

const {
  runAI
} = require("../controllers/aiController");

router.get("/", runAI);

module.exports = router;