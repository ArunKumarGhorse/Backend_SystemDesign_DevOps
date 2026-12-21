import { Timestamp } from "mongodb";
import mongoose, { mongo } from "mongoose";
const userSchema = mongoose.Schema({
    name:{
        type:String,
        minlength:3,
        Maxlength:20,
        trim:true,
        required: true
    },
    accountNumber:{
        type:Number,
        required: true,
        unique:true
    },
    age:{
        type:Number,
        min:18,
        max:100,
       required: true
    },
    balance:{
        type:Number,
        min:0,
        required: true
    },
    accountType:{
        type:String,
        required: true,
        enum:["Savings","Current"],
        default:"Savings"
    }
},{Timestamp:true})

const Customer = mongoose.model("Custumer",userSchema);
export default Customer;