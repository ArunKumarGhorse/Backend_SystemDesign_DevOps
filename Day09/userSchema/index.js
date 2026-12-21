import { Timestamp } from "mongodb";
import mongoose, { mongo } from "mongoose";
const userSchema = mongoose.Schema({
    name:{
        type:String,
        minlength:3,
        Maxlength:20,
        trim:true,
        require:true
    },
    accountNumber:{
        type:Number,
        require:true,
        unique:true
    },
    age:{
        type:Number,
        min:18,
        max:100,
        require:true
    },
    balance:{
        type:Number,
        min:0,
        require:true
    },
    accountType:{
        type:String,
        require:true
    }
},{Timestamp:true})

const Customer = mongoose.model("Custumer",userSchema);
export default Customer;