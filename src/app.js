import express from "express";
import nunjucks from "nunjucks";
import path from "node:path";

const app=express();
const port=process.env.PORT || 8080;

// Built-in middleware for parsing JSON
app.use(express.json());
// Built-in middleware for parsing URL-encoded data
app.use(express.urlencoded({ extended: true }));

import { mdb } from "./dao.js";
import Car from "./models/cars.js";
import Brands from "./models/brands.js";
import User from "./models/users.js";

app.use(express.static('src/public'));
app.use(express.static("node_modules/bootstrap/dist"));

// configure
nunjucks.configure(path.resolve('src/views'),{
    express:app,
    autoescape:true,
    noCache:false,
    watch:true
});

import carsrouter from "./routes/cars.js";
import apirouter from "./routes/api.js";

app.use("/cars", carsrouter);
app.use("/api",apirouter);

app.get("/",async (req,res)=>{

     const cars=await Car.find().select('name -_id').limit(10);
          
     res.status(200).render("index.html",{title:"cars portal", cars:cars});
});

app.get("/add",(req,res)=>{
     res.status(200).render("add.html",{title:"Add Cars"})
});

app.get("/brands",async (req,res)=>{
     const brands=await Brands.find().select('name -_id');
;
     res.status(200).render("brands.html",{title:"Add Car Brands", brands:brands})
});


app.get("/search",async (req,res)=>{
     const car=req.query.car;

     const cars=await Car.find({name:car}).select('name type price brand -_id').populate('brand','name -_id');
     
     res.status(200).render("search.html",{title:"Search car",data:cars[0]});

});


app.get("/*splat",(req,res)=>{
     res.status(404).send(`Page Not Found, Go to <a href="/">Homepage</a>`)
});


app.listen(port,()=>{
     console.log(`app running at http://127.0.0.1:${port}`);
});