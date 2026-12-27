import express from "express";
import nunjucks from "nunjucks";
import path from "node:path";
import { mdb } from "../dao.js";
import Car from "../models/cars.js";

const carsrouter=express.Router();

carsrouter.get("/",async (req,res)=>{
     const cars=await Car.find()
          .select('name type price brand -_id')
          .populate('brand','name');
     res.status(200).render("all.html",{title:"All Cars", cars:cars});
});

export default carsrouter;