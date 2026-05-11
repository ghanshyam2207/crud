const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const route = require("./routes/StdRoute");

const app = express();

// mongoose.connect("mongodb://127.0.0.1:27017/studentsdb")
// .then(()=>{
//     console.log("Database connected successfully");
// })
// .catch((err)=>{
//     console.log("Database error:", err);
// });

mongoose.connect("mongodb+srv://ghanshyamgohite2205_db_user:dQbSb3G2Fv9IH7Vc@clustermern.p0lbsck.mongodb.net/?appName=ClusterMern")
.then(()=>{
    console.log("Database connected successfully");
})
.catch((err)=>{
    console.log("Database error:", err);
});

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", route);





app.listen(8000, ()=>{
    console.log("Server running on port 8000");
});
