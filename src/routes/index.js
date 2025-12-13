const express = require("express");

const newsletterRoutes = require("./newsletter.routes");
const contactRoutes = require("./contact.routes");


const router = express.Router();

router.use("/newsletter", newsletterRoutes);
router.use("/contact", contactRoutes);


module.exports = router;
