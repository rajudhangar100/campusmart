import mongoose from "mongoose";

const UserSchema=new mongoose.Schema({
    email:{type:String,required:true},
    posts:{type:[Number],required:true}
})
//yeh check karege ki exist karta hai, toh compile mat karo, nahi tho kardo
const User=mongoose.models?.users || mongoose.model("users",UserSchema);
export default User
