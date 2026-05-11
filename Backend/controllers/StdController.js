const { response } = require("express");
const stdModel = require("../models/StdModel");


const dataSava = async (req,res)=>{
   const {roll, name, course} =  req.body;

   const data = await stdModel.create ({
       roll:roll,
       name: name,
       course: course
   })

   res.send("Data succefully savee");

}

const dataSend = async (req,res)=>{
    const data = await stdModel.find();
    res.json(data);
    // res.send("Data send Successfully");
    console.log(data)
}

const searchData = async (req,res)=>{

  const { roll } = req.query;
     const rool = await stdModel.find({roll:roll});
     res.send(rool);
}


const updateData = async (req,res)=>{
    const data = await stdModel.find();
    res.json(data);
    console.log(data);
}


const deleteData = async (req,res)=>{
    const {roll}  =  req.query;
     const data =  await stdModel.findOneAndDelete({ roll: roll })
   res.json(data);
}

module.exports={
    dataSava,
    dataSend,
    searchData,
    updateData,
    deleteData

}