const express = require("express");
const app = express();
const db = require("./db");
const personroutes = require("./routes/personRoutes.js");
const menuRoutes = require("./routes/menuRoutes.js");
//
const bodyparser = require("body-parser");
app.use(bodyparser.json());

app.use("/person", personroutes);
app.use("/menu", menuRoutes);

app.listen(3000, () => {
  console.log("server connected........");
});
