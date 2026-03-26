require("dotenv").config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());

mongoose.connect(process.env.DB_URL)
.then(()=>console.log("mongo db connected"))
.catch((error)=>console.log(error));
const postsdata = require("./controller/controller");
app.get("/posts",postsdata.findpost);
app.post("/posts",postsdata.createpost);


app.listen(process.env.Port,()=>{
    console.log("server in running");
});