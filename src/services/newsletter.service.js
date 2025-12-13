const db = require("../config/db");

exports.subscribe = async (email) => {
  const container = db.container(process.env.COSMOS_NEWSLETTER_CONTAINER);

  // Check if exists
  const { resource: existing } = await container.item(email, email).read().catch(() => ({ resource: null }));

  if (existing) {
    return { error: "Email already subscribed" };
  }

  const item = { email, createdAt: Date.now(), id: email };

  await container.items.create(item);

  return { success: true };
};
