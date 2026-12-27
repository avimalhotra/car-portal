import mongoose from "mongoose";

const Schema=mongoose.Schema;

const BrandSchema=new Schema({
     name:{
          type:String,
          required:true,
          unique:true,
          trim:true,
          dropdups:true,
          minlength:3,
          maxlength:20,
     },
     alias:{
          type:String,
          required:true,
          unique:true,
          trim:true,
          dropdups:true,
          minlength:3,
          maxlength:20,
     },
     rank:{
          type:Number,
          required:true,
          min:1,
          max:100,
     }
},{collection:"brands"});

const Brands=mongoose.model("Brands",BrandSchema);

export default Brands;