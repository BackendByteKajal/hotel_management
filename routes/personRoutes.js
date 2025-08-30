const express = require("express");
const router = express.Router();
const person = require("../models/personModel");

router.get("/", async (req, res) => {
  try {
    const personDetails = await person.find();
    console.log(personDetails);
    if (!personDetails.length) {
      res.status(404).json({ message: "PersonDetails not Found" });
    }
    res.status(200).json({ personDetails: personDetails });
  } catch (err) {
    console.error(`Error in fetching personDetails:${err}`);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/:workType", async (req, res) => {
  try {
    console.log("get");
    const workType = req.params.workType;
    const personDetails = await person.find({ work: workType });
    console.log(personDetails);
    if (!personDetails.length) {
      res.status(404).json({ message: "PersonDetails not Found" });
    }
    res.status(200).json({ personDetails: personDetails });
  } catch (err) {
    console.error(`Error in fetching personDetails by Id:${err}`);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const newPerson = new person(data);
    const personDetails = await newPerson.save();
    res.status(200).json({ personDetails: personDetails });
  } catch (err) {
    console.error(`Error in saving personDetails:${err}`);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const personId = req.params.id;
    const deletedData = await person.findByIdAndDelete(personId);
    res.status(200).json({ message: "Person Deleted successfully" });
  } catch (err) {
    console.error(`Error in delete personDetails by Id:${err}`);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


router.put("/:id", async (req, res) => {
  try {
    const personId = req.params.id;
    const updatedData=req.body;
    const response = await person.findByIdAndUpdate(personId,updatedData);
    if (!response) {
      res.status(404).json({ message: "PersonDetails not Found" });
    }
    res.status(200).json({ message: "Person updated successfully",updatedDetails:response });
  } catch (err) {
    console.error(`Error in delete personDetails by Id:${err}`);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
