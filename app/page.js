"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { generateRandomposts } from "@/actions/useractions";
import Displaypost from "@/components/displaypost";

export default function Home() {
  const [postdata,setpostdata] = useState([]);

  const generateData=async ()=>{
    const data = await generateRandomposts()
    if(data)  setpostdata(data);
    console.log("this is data: ",data);
    console.log("postdata: ",postdata)
  }
  useEffect(()=>{
    generateData();
  },[]);
  return (
    <>
      <header className="py-8 text-slate-800 text-center">
        <h1 className="text-4xl font-bold">Welcome to CampusMart!</h1>
        <p className="mt-4 text-gray-800 text-lg">
          A dedicated marketplace for students, where buying and selling
          essentials is easier than ever
        </p>
      </header>

      {/* Post Container */}
      <div className="flex flex-col items-center py-10  min-h-screen">
      <h2 className="text-4xl font-bold  mb-6">Recommendations: </h2>
        {postdata.length > 0 && <Displaypost postdata={postdata}/>}
        {!postdata.length  && <p className='text-xl font-semibold text-gray-800'>No Products added yet!!!</p>}
    </div>
    </>
  );
}
