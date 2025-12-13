const express = require("express");
const { body } = require("express-validator");
const NewsletterController = require("../controllers/newsletter.controller");

const router = express.Router();

router.post(
  "/subscribe",
  body("email").isEmail(),
  NewsletterController.subscribe
);

module.exports = router;
