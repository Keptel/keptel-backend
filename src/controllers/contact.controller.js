const ContactService = require("../services/contact.service");

const ContactController = {
  async submit(req, res) {
    const result = await ContactService.submit(req.body);
    return res.json({ message: "Contact form submitted", data: result });
  }
};

module.exports = ContactController;
