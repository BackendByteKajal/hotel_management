const mongoose = require("mongoose");

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: false,
  },
  age: {
    type: Number,
    required: false,
    unique: false,
  },
  work: {
    type: String,
    enum: ["chef", "manager", "waiter"],
    required: true,
    unique: false,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  address: {
    type: String,
    required: true,
    unique: false,
  },
  mobile_no: {
    type: String,
    required: false,
    unique: false,
  },
});

const personModel=new mongoose.model('person',personSchema);
module.exports=personModel;
