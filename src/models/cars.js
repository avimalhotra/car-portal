import mongoose from "mongoose";

const Schema=mongoose.Schema;

const CarSchema=new Schema({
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
     ,brand:{ 
          type: Schema.Types.ObjectId, 
          ref: 'Brands'
      }
},{collection:"democars"});

const Car=mongoose.model("Car",CarSchema);

export default Car;