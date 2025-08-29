const express = require("express");
const router = express.Router();
const Person = require("../models/person");

router.get("/", async (req, res) => {
  try {
    const data = await Person.find();
    res.status(200).json(data);
  } catch (err) {
    console.error(`Error in Fetching personDerails:${err}`);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:workType", async (req, res) => {
  try {
    const workType = req.params.workType;
    if (
      workType === "chef" ||
      workType === "waiter" ||
      workType === "manager"
    ) {
      const data = await Person.find({ work: workType });
      res.status(200).json(data);
    } else {
      res.status(404).json({ error: "Invalid work Type......u" });
    }
  } catch (err) {
    console.error(`Error in Fetching personDerails:${err}`);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const data = req.body;
    //cretae new Person document using mongoose model
    const newPerson = new Person(data);
    const response = await newPerson.save();
    res.status(200).json(response);
  } catch (err) {
    console.error(`Error in saving personDerails:${err}`);
    res.status(500).json(err);
  }
});

router.put("/:id", async (req, res) => {
  console.log("id");
  try {
    console.log(":id");
    const personId = req.params.id;
    const updatedPersondata = req.body;
    const response = await Person.findByIdAndUpdate(
      personId,
      updatedPersondata,
      {
        new: true, //return updated document,
        runValidators: true, //Run Mongoose Validator
      }
    );
    if (!response) {
      response.status(404).json({ error: "Person Not Found" });
    }
    res.status(500).json(response);
  } catch (err) {
    console.error(`Error in Update personDerails:${err}`);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
     console.log(":id");
    const personId = req.params.id;
    //delete person data by id
    const response =await Person.findByIdAndDelete(personId);
    console.log(response,"res")
     if (!response) {
      res.status(404).json({ error: "Person Not Found" });
    }
    res.status(200).json({message:"Person Deleted successfully.."})
    
  } catch (err) {
    console.log(`Error in Delete Person Data:${err}`);
    res.status(500).json({error:"Internal Server Error"})
  }
});

module.exports = router;
