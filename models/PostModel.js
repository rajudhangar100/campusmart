import mongoose from "mongoose";

const postSchema=new mongoose.Schema({
    postid:{type:Number,required:true},
    email:{type:String,required:true},
    url:{type:[String],required:true},
    name:{type:String,required:true},
    price:{type:Number,required:true},
    keywords:{type:[String]},
    description:{type:String,required:true},
    uploadedDate:{type:Date,default:Date.now()}
})

const Posts=mongoose.models?.posts || mongoose.model("posts",postSchema);
export default Posts;