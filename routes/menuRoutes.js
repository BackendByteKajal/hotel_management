const express = require("express");
const router = express.Router();
const MenuItem = require("../models/menu.js");



router.get("/", async (req, res) => {
  try {
    const response = await MenuItem.find();
    res.status(200).json(response);
  } catch (err) {
    console.error(`Error in fetinging menu details:${err}`);
  }
});


router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const newMenuData = new MenuItem(data);
    const reponse=await newMenuData.save();
    res.status(200).json(re)
  } catch (err) {
    console.error(`Error in saving menuItem:${err}`);
    res.status(500).json({err:"Internal server error"})
  }
});
module.exports=router;
