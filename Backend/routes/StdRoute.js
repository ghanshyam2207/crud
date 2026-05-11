const express = require("express");

const route = express.Router();

const stdController = require("../controllers/StdController");

route.post("/insert", stdController.dataSava);
route.get("/display", stdController.dataSend);
route.get("/search", stdController.searchData);
route.get("/update", stdController.updateData);
route.delete("/deletedata", stdController.deleteData);


module.exports= route;

