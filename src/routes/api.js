import express from "express";
import path from "node:path";
import Car from "../models/cars.js";

const apirouter=express.Router();

apirouter.get("/",(req,res)=>{
     res.status(200).send(`All APIS, 
          <ul>
               <li><a href="api/cars">Cars API</a></li>
          </ul>     
     `);
});

apirouter.get("/cars", async (req,res)=>{
     const cars=await Car.find().select('name type price -_id');
     res.status(200).send(cars);
});

apirouter.post("/addcar", async (req,res)=>{
     const {name,type,price}=req.body;

     const newCar=new Car({name:name,type:type,price:price});

     try{
          await newCar.save();
          
          res.status(200).json({status:"success"});
     }
     catch(err){
          res.status(500).json({status:"car name already added"});
     }


     // try{
     //      const res=await newCar.save();
     //      console.log("saved");
          
     //      res.status(200).json({status:"success"});
     // }
     // catch(err){
     //      console.warn("not saved");
     //      res.status(200).json({status:"failed"});
     // }

     

});


export default apirouter;