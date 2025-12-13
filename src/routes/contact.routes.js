const express = require("express");
const ContactController = require("../controllers/contact.controller");

const router = express.Router();

router.post("/submit", ContactController.submit);

module.exports = router;
