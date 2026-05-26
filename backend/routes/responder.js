const express = require("express");
const router = express.Router();

const {
  getResponders
} = require("../controllers/responderController");

router.get("/", getResponders);

module.exports = router;