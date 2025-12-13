const { v4: uuid } = require("uuid");
const db = require("../config/db");

exports.submit = async (data) => {
  const container = db.container(process.env.COSMOS_CONTACT_CONTAINER);

  const item = {
    id: uuid(),
    name: data.name,
    email: data.email,
    message: data.message,
    createdAt: Date.now()
  };

  await container.items.create(item);

  return item;
};
