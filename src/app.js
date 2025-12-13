const express = require("express");
const cors = require("cors");
const routes = require("./routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/api", routes);
app.get("/ping", (req, res) => res.send("API is working"));

module.exports = app;
