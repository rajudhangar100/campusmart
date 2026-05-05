"use client";
import React  from "react";
import { useState,useEffect } from "react";
import { useRouter } from "next/navigation";
import { insertpost } from "@/actions/useractions";
import { useSession } from "next-auth/react";

const page = () => {
  const [uploadedImage, setUploadedImage] = useState("");
  const router=useRouter();
  const {data: session,status} = useSession();
  const [isloading,setisloading]=useState(false);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    keywords: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  
  useEffect(() => {
    if(status === 'loading')  return;
    if(!session){
      router.replace("/login");
    }
  }, [session,router,status])  

  const handleImageUpload = (e) => {
    const file = e.target.files[0]; //files ko extract karrah hai
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedImage(reader.result); // Set the uploaded image as a base64 URL
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handlesubmit= async (e)=>{
    e.preventDefault();//Prevents the default behaviour of the submit action
    setisloading(true);
    await insertpost(formData,uploadedImage,session.user.email);
    setisloading(false);
    router.replace("/yourposts");
  }
  if(isloading === true || status === 'loading'){
    return ( <img src="/loading.gif" className="mx-auto" width={320} height={320} priority={12} alt="Loader"/>)
  }
  return (
    <>
      <div className="flex flex-col items-center  bg-white text-black px-4 py-3">
        {/* Huge container for uploading image */}
        <div className="hover:underline w-full max-w-lg h-96 bg-gray-100 border-2 border-dashed border-black rounded-lg flex justify-center items-center mb-6 relative">
          {uploadedImage ? (
            <img
              src={uploadedImage}
              alt="Uploaded"
              className="w-full h-full object-fill rounded-lg"
            />
          ) : (
            <label
              htmlFor="image-upload"
              className="flex flex-col items-center justify-center w-full h-full cursor-pointer text-black font-semibold hover:bg-slate-200"
            >
              <span>Click to upload an image</span>
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          )}
        </div>

        {/* Container for image info like price, keywords, description */}
        <div className="w-full max-w-lg bg-gray-100 p-6 rounded-lg shadow-md">
          
          <form className="flex flex-col gap-4" onSubmit={handlesubmit}>
            <div>
              <label className="block font-bold mb-1">Name: </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="Enter name"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Price:</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="Enter price"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Keywords:</label>
              <input
                type="text"
                name="keywords"
                value={formData.keywords}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="Enter keywords (comma separated)"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Description:</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="Enter description"
                rows="4"
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-black text-white font-semibold py-2 px-4 rounded-md hover:bg-gray-800"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default page;
