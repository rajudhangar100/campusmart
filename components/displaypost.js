import { useRouter } from 'next/navigation'
import React from 'react'

const Displaypost = ({postdata}) => {
    const router = useRouter();

    const handlepost=(post)=>{
        router.replace(`/${post.postid}`)
    }
   console.log(postdata);
  return (
    <div className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-[80%]">
        {postdata.map((post, key) => (
          <div 
            key={key} 
            className="rounded-2xl bg-gray-200 shadow-lg p-4 transition-transform transform hover:scale-105 cursor-pointer"
            onClick={() => handlepost(post)}
          >
            {/* Image */}
            <div className="w-full h-[200px] overflow-hidden rounded-xl">
              <img 
                src={post.url[0]} 
                alt="Post Image" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Post Title */}
            <div className="mt-3 text-center">
              <h3 className="text-lg font-semibold text-gray-700">{post.name}</h3>
            </div>
          </div>
        ))}
      </div>
  )
}

export default Displaypost
