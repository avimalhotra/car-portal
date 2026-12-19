import mongoose from "mongoose"
const Schema=mongoose.Schema;

const UserSchema=new Schema({
     Name:{
          type:String,
          required:true,
          unique:true,
          trim:true,
          minlength:3,
          maxlength:12,
     },
     Age:{
          type:Number,
          required:true,
          min:1,
          max:100,
     },
     'S No':{
          type:Number,
          required:true,
          unique:true,
          dropDups:true,
          min:1,
          max:10000,
     }
},{collection:"users"});

const User=mongoose.model("User",UserSchema);

export default User;