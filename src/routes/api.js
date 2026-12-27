import express from "express";
import path from "node:path";
import Car from "../models/cars.js";
import Brands from "../models/brands.js";

const apirouter=express.Router();

apirouter.get("/",(req,res)=>{
     res.status(200).send(`All APIS, 
          <ul>
               <li><a href="/api/cars">Cars API</a></li>
               <li><a href="/api/brands">Brands API</a></li>
          </ul>     
     `);
});

apirouter.get("/cars", async (req,res)=>{
     const cars=await Car.find()
          .select('name type price -_id')
          .populate('brand','name -_id')
          .lean();
     res.status(200).send(cars);
});

apirouter.get("/search", async (req,res)=>{
     const car=req.query.car;
     
     const cars=await Car.find({name:new RegExp(car)}).select('name -_id');
     
     (cars.length) ? res.status(200).json(cars) : res.status(200).json([{error:"no car found"}]);

});


apirouter.post("/addcar", async (req,res)=>{
     const {name,type,price,brand}=req.body;

     try{
          // match brand name, ignoring case
          const brandDoc=await Brands.findOne({name:brand}).collation({locale:"en",strength:2});

          if(!brandDoc) return res.status(400).json({status:"brand not found"});

          const newCar=new Car({name:name,type:type,price:price,brand:brandDoc._id});
          await newCar.save();
          
          res.status(200).json({status:"success"});
     }
     catch(err){
          res.status(500).json({status:"car name already added"});
     }



     

});


export default apirouter;