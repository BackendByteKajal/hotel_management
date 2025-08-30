const mongoose = require("mongoose");
require("dotenv").config();

//set up mongodb connection
mongoose.connect(process.env.MONGODB_CONNECTION_URL);
//mongodb connection object
const db = mongoose.connection;

db.on("connected", () => {
  console.log("mongodb server connected");
});

db.on("disconnected", () => {
  console.log("mongodb server disconnected");
});

db.on("error", () => {
  console.log("error in mopngodb mongodb server connection");
});

module.exports = db;
