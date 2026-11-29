import express from "express";
import nunjucks from "nunjucks";
import path from "node:path";

const app=express();
const port=process.env.PORT || 8080;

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

app.get("/",(req,res)=>{
     res.status(200).render("index.html",{title:"cars portal", cars:["swift","baleno","brezza"], company:{founded:2012,awards:"Top car Magzine in 2022",id:222,year:new Date().getFullYear()}});
});

app.get("/*splat",(req,res)=>{
     res.status(404).send(`Page Not Found, Go to <a href="/">Homepage</a>`)
})


app.listen(port,()=>{
     console.log(`app running at http://127.0.0.1:${port}`);
});