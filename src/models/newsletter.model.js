const supabase = require("../config/db");

const NewsletterModel = {
  async findByEmail(email) {
    return supabase.from("newsletter").select("*").eq("email", email).single();
  },

  async create(email) {
    return supabase.from("newsletter").insert({ email });
  }
};

module.exports = NewsletterModel;
