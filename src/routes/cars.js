import express from "express";
import nunjucks from "nunjucks";
import path from "node:path";

const carsrouter=express.Router();

carsrouter.get("/",(req,res)=>{
     res.status(200).send("All Cars");
});

export default carsrouter;