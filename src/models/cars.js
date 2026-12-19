import mongoose from "mongoose";

const Schema=mongoose.Schema;

const CarSchema=new Schema({
     // name:String,
     // type:String,
     // price:Number
     name:{
          type:String,
          required:true,
          unique:true,
          trim:true,
          minlength:3,
          maxlength:12,
     },
     type:{
          type:String,
          required:true,
          enum:['sedan', 'suv', 'hatchback',"mpv","coupe"]
     }
     ,price:{
          type:Number,
          required:true,
          min:0,
          max:100000000,
     }
},{collection:"suzuki"});

const Car=mongoose.model("Car",CarSchema);

export default Car;
