'use client'
import { searchItem } from '@/actions/useractions';
import React, { useEffect, useState } from 'react'
import { use } from 'react';
import NotFoundPage from '@/app/notfound/page';
import Displaypost from '@/components/displaypost';

const Page = ({params}) => {
    const { item } = use(params);
    const [postdata,setpostdata] = useState([]);
    const [productName,setproductName] = useState("");

    const finditem = async (item) =>{
      let n="%20",temp="";
      let count=0,i=0;
      while(i<item.length){
        if(item[i] === n[0] && i+1<item.length && item[i+1] === n[1] && i+2<item.length && item[i+2] === n[2]){
          temp+=" ";
          i+=3;
        }else{
          temp+=item[i];
          i++;
        }
      }
      setproductName(temp);
      const data = await searchItem(temp);
      setpostdata(data);
    }

    useEffect(()=>{
        finditem(item);
    },[]);

  return (
    <div className="flex flex-col py-10 mx-auto min-h-screen w-[80%]">
      <h2 className="text-xl font-semibold  text-gray-800 mb-3"> Items we found for your search: "<span className='font-bold text-2xl'>{productName}</span>"</h2>
      {postdata && <Displaypost postdata={postdata}/>}
      {!postdata.length && <NotFoundPage/>}
    </div>
  )
}

export default Page
