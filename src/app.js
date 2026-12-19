import express from "express";
import nunjucks from "nunjucks";
import path from "node:path";

const app=express();
const port=process.env.PORT || 8080;

import { mdb } from "./dao.js";
import Car from "./models/cars.js";
import User from "./models/users.js";

app.use(express.static('src/public'));
app.use(express.static("node_modules/bootstrap/dist"));

// configure
nunjucks.configure(path.resolve('src/public/views'),{
    express:app,
    autoescape:true,
    noCache:false,
    watch:true
});

import carsrouter from "./routes/cars.js";
app.use("/cars", carsrouter);

app.get("/",async (req,res)=>{

     const cars=await Car.find().select('name -_id');
          
     res.status(200).render("index.html",{title:"cars portal", cars:cars});
});

app.get("/api/cars", async (req,res)=>{
      const cars=await Car.find().select('name type price -_id');

      res.status(200).send(cars);
});

app.get("/*splat",(req,res)=>{
     res.status(404).send(`Page Not Found, Go to <a href="/">Homepage</a>`)
})


app.listen(port,()=>{
     console.log(`app running at http://127.0.0.1:${port}`);
});