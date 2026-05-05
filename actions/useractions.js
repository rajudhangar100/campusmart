"use server"
import Posts from '@/models/PostModel';
import User from '@/models/UserModel';
import connectDb from '@/components/connectDb';

export  async function insertpost(data,url,email){
    try {
        await connectDb();
        const n = await Posts.countDocuments();
        await Posts.insertOne({
            postid:n+1,
            email:email,
            url:url,
            name:data.name,
            price:data.price,
            keywords:data.keywords,
            description:data.description,
        })   
        console.log("success in uploading post");
    } catch (error) {
        console.log("Error inserting the post info to DB: ",error);
    }
}

export  async function fetchpost(user){
    try {
        await connectDb();
        let posts = await Posts.find({email:user.email});
        return JSON.parse(JSON.stringify(posts));   
    } catch (error) {
        console.log("Error Fetching the selling items info to DB: ",error);
    }
}

export async function fetchOnePost(postid){
    try{
        await connectDb();
        let post = await Posts.findOne({postid:postid});
        return JSON.parse(JSON.stringify(post));
    }catch(error){
        console.log("Error fetching One Post: ",error);
    }
}

export async function generateRandomposts(){
    try{
        await connectDb();
        let n=await Posts.countDocuments();
        if(n>6) n=6;
        // let n=0;
        let post;
        let arr=[];
        for(let i=1;i<=n;i++){
            post = await Posts.findOne({postid:i});
            arr.push(JSON.parse(JSON.stringify(post)));
        }
        return arr;
    }catch(error){
        console.log("error in generateRandomposts: ",error);
    }
}

export async function searchItem(item){
    try{
        await connectDb();
        let n=await Posts.countDocuments();
        if(n>6) n=6;
        let post,updated;
        let arr=[];
        for(let i=1;i<=n;i++){
            post = await Posts.findOne({postid:i});
            updated = JSON.parse(JSON.stringify(post));
            console.log(item);
            if(updated.name === item){
                arr.push(updated);
            }else{
                for(let j=0;j<updated.keywords.length;j++){
                    if(updated.keywords[j] === item){
                        arr.push(updated);
                        break;
                    }
                }
            }
        }
        return arr;
    }catch(error){
        console.log("error in searching: ",error);
    }
}

export async function addItem(postid,email){
    try{
        await connectDb()
        const user = await User.findOne({email:email});
        if(!user){
            await User.create({
                email: email,
                posts:[postid]
            })
            return;
        }
        let arr = user.posts || [];
        arr.push(postid);
        await User.updateOne({email:email},{posts: arr}) 
    
    }catch(error){
        console.log("Error in Add to Cart: ",error);
    }
}   

export  async function cartItems(email){
    try{
        await connectDb()
        const user = await User.findOne({email:email});
        if(!user){
            console.log("User Doesn't Exist");
            return [];
        }
        let item = JSON.parse(JSON.stringify(user));
        let postarr = item.posts;
        let n,arr=[];
        for(let i=0;i<postarr.length;i++){
            n = await Posts.findOne({postid:postarr[i]});
            arr.push(JSON.parse(JSON.stringify(n)));
        }
        return arr;
    }catch(error){
        console.log("Error in showing the products of Add to Cart: ",error);
    }
}

export async function isOwner(postid,user_email) {
    try{
        await connectDb();
        const post=await Posts.findOne({postid:postid});
        if(!post){  
            console.log("Post doesn't Exist");
            return false;
        }
        if(post.email === user_email){
            return true;
        }
        return false;
    }catch(error){
        console.log("Error in checking the owner", error);
        return false;
    }
}

export async function deletepost(postid){
    try{
        await connectDb();
        await Posts.findOneAndDelete({postid:postid});
    }catch(error){
        console.log("Error in Deleting the post", error);
    }
}