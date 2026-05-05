'use client'
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { fetchpost } from '@/actions/useractions';
import Displaypost from '@/components/displaypost';

const Page = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [postdata, setpostdata] = useState([]);

  const getPostData = async (user) => {
    const data = await fetchpost(user)
    setpostdata(data);
  };
  useEffect(() => {
    if (status === 'loading') return; // Do nothing while loading
    if (!session) {
      router.replace("/login");
    } else {
      getPostData(session.user)
    }
  }, [session, status, router]);

  if (status === 'loading') {
    return (
    <div className='flex items-center justify-center min-h-screen bg-slate-300 blur-lg'>
        <img src="/loading.gif" width={120} height={120} priority={12} alt="Loader"/>
    </div>
    );
  }

  return (
    <div className="flex flex-col items-center py-10  min-h-screen">
      <h2 className="text-4xl font-bold text-gray-800 mb-6">📌 Your Posts</h2>
      {postdata && <Displaypost postdata={postdata}/>}
      {!postdata.length && <p className='text-xl font-semibold text-gray-800'>No Posts added yet!!!</p>}
    </div>
  );
};

export default Page;