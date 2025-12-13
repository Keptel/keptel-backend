const NewsletterService = require("../services/newsletter.service");

const NewsletterController = {
  async subscribe(req, res) {
    const { email } = req.body;

    const result = await NewsletterService.subscribe(email);

    if (result.error) {
      return res.status(400).json({ message: result.error });
    }

    return res.json({ message: "Subscribed successfully" });
  }
};

module.exports = NewsletterController;
