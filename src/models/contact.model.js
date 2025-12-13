const supabase = require("../config/db");

const ContactModel = {
  async create(payload) {
    return supabase.from("contact").insert(payload);
  }
};

module.exports = ContactModel;
