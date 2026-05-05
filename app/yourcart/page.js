'use client'
import { useSession } from 'next-auth/react'
import React, { useEffect, useState } from 'react'
import { cartItems } from '@/actions/useractions'
import { useRouter } from 'next/navigation'
import Displaypost from '@/components/displaypost'

const Page = () => {
    const {data: session,status} = useSession();
    const [postdata,setpostdata]=useState([]);
    const router = useRouter();

    const showcart = async (email)=>{
        console.log("showcart run hua");
        const items = await cartItems(email);
        console.log(items);
        setpostdata(items);
    }

    useEffect(()=>{
        if(status === 'loading')    return;
        if(session){
            showcart(session.user.email);
        }else{
            router.replace("/login");
        }

    },[session]);

    if (status === 'loading') {
        return (
        <div className='flex items-center justify-center min-h-screen'>
            <img src="/loading.gif" width={120} height={120} priority={12} alt="Loader"/>
        </div>
        );
      }
  return (
    <div className="flex flex-col items-center py-10  min-h-screen">
    <h2 className="text-4xl font-bold text-gray-800 mb-6">Your Add to Cart Products</h2>
    {postdata && <Displaypost postdata={postdata}/>}
    {!postdata.length && <p className='text-xl font-semibold text-gray-800'>No Products added yet!!!</p>}
  </div>
  )
}

export default Page
