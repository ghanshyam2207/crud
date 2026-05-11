const mongoose = require("mongoose");


const StdSchema = new mongoose.Schema({
    roll:Number,
    name:String,
    course:String
})

module.exports = mongoose.model("student", StdSchema);