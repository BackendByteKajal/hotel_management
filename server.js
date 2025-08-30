const express = require("express");
const app = express();
require("dotenv").config();
const db = require("./connections/db.js");
const bodyParser=require('body-parser');
const personRoutes=require('./routes/personRoutes.js')
//body-parser middleware
app.use(bodyParser.json())

app.use('/person',personRoutes)

//health route
app.get("/health", (req, res) => {
  try {
    if (db.readyState == 1) {
      res.status(200).json({ server: "connected", db: "connected" });
    }else{
    res.status(500).json({ server: "connected", db: "not connected" });
    }
  } catch (err) {
    console.log(`Health Check Failed`);
    res.status(500).json({ server: "error" });
  }
});
//
const port = process.env.PORT || 5000;
//create server
app.listen(port, () => {
  console.log(`server Running at port ${port}`);
});
