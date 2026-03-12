import mongoose from "mongoose"
import cors from "cors"
import express from "express"
import {User} from "./db.js"
// import User from "../../backend/models/User";

const app=express();
app.use(cors());
app.use(express.json());

app.get("/getUsers",async function(req,res){
    const userList=await User.find({})
    res.json({
        User:userList
    })

})

app.post("/user",async function(req,res){
    const response=await User.create({
        "name":req.body.name,
        "email":req.body.email,
        "password":req.body.password
    })
    res.json({
        message:"success"
    })
})
app.get("/user/:email", async function(req, res){
    const response = await User.findOne({email:req.params.email});

    res.json({
        message: "success",
        data: response
    });
});
app.delete("/user/:email", async function(req, res){
    const response = await User.findOneAndDelete({email:req.params.email});

    res.json({
        message: "deleted successfully",
        data: response
    });
});
app.listen(3000,async function(){
    await mongoose.connect("mongodb://localhost:27017/studentDB")
    console.log("listening to port 3000...")
})