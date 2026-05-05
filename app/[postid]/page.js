"use client";
import { use } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { deletepost, fetchOnePost, isOwner } from "@/actions/useractions";
import ImageSlider from "../imageslider/page";
import { addItem } from "@/actions/useractions";

export const SureDelete = ({ id }) => {
  const [isdeleted, setisdeleted] = useState(false);
  const handlecancel = () => {
    setisdeleted(true);
  };
  const handleok = async () => {
    await deletepost(id);
  };
  if (isdeleted == true) {
    return <></>;
  }
  return (
    <div className="min-h-screen blur-lg bg-slate-100 w-full flex justify-center items-center">
      <div className="container flex flex-col gap-3 h-[30%] w-[40%] bg-slate-800">
        <span className="text-3xl font-bold text-white">Are you sure?</span>
        <span className="text-sm font-serif text-slate-300">
          Do you want to delete this post
        </span>
        <div className="flex justify-end">
          <button
            className="text-xl font-semibold bg-slate-400 hover:bg-slate-600"
            onClick={handlecancel}
          >
            Cancel
          </button>
          <button
            className="text-xl font-semibold bg-red-600 hover:bg-red-700"
            onClick={handleok}
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

const page = ({ params }) => {
  const { postid } = use(params);
  const { data: session, status } = useSession();
  const [isadded, setisadded] = useState(false);
  const router = useRouter();
  const [showdeletebox, setshowdeletebox] = useState(false);
  const [postdata, setpostdata] = useState({});
  const [isowner, setisowner] = useState(false);

  const handlecancel = () => {
    setshowdeletebox(false);
  };

  const handleok = async () => {
    await deletepost(postid);
    router.replace("/yourposts");
  };

  const handleAddtoCart = async () => {
    if (session) {
      await addItem(postid, session.user.email);
      setisadded(true);
      console.log("Added Item");
    } else {
      alert("First Login to our Website to Add Items");
    }
  };

  const checkup = async (email, id) => {
    console.log("yaha par")
    const t = await isOwner(id, email);
    setisowner(t);
    console.log("owner: ",t)
  };

  const handleDelete = () => {
    // await deletepost(postid);
    setshowdeletebox(true);
  };
  async function doit(postid){
    try{
      const data = await fetchOnePost(postid);
      setpostdata(data);
    }catch(error){
      console.error("Error in fetching postdetail from postID: ",error);
    }
  }
  useEffect(() => {
    if (status === "loading") return;
    doit(postid);
    console.log('owner: ',isowner)
    if(!isowner)    checkup(session.user.email, postid);
  }, [status]);

  useEffect(() => {
    if (showdeletebox) {
        document.body.style.overflow = "hidden";  // Disable scrolling
    } else {
        document.body.style.overflow = "auto";  // Enable scrolling back
    }

    return () => {
        document.body.style.overflow = "auto";  // Cleanup on unmount
    };
}, [showdeletebox]);

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <img
          src="/loading.gif"
          width={120}
          height={120}
          priority={12}
          alt="Loader"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      {showdeletebox && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-xl w-[90%] max-w-md p-6 text-center">
            <h2 className="text-2xl font-bold text-gray-800">Are you sure?</h2>
            <p className="text-gray-600 mt-2">
              Do you really want to delete this post? This action cannot be
              undone.
            </p>
            <div className="flex justify-center gap-4 mt-6">
              <button
                className="px-5 py-2 text-white bg-gray-500 rounded-lg hover:bg-gray-600 transition-all"
                onClick={handlecancel}
              >
                Cancel
              </button>
              <button
                className="px-5 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700 transition-all"
                onClick={handleok}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white shadow-lg rounded-lg overflow-hidden max-w-3xl w-full">
        {/* Image Section */}
        {postdata.url && <ImageSlider urls={postdata.url} />}
        {/* Content Section */}
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Product Name: {postdata.name || "Post Name"}
          </h2>
          <p className="text-gray-600 mt-2">
            Description: {postdata.description || "No description available."}
          </p>

          {/* Keywords */}
          {postdata.keywords && postdata.keywords.length > 0 && (
            <div className="mt-4">
              <h3 className="text-gray-700 font-semibold">Keywords:</h3>
              <div className="flex flex-wrap gap-2 mt-2">
                {postdata.keywords.map((keyword, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-sm bg-gray-200 rounded-full"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Price & Add to Cart */}
          <div className="mt-6 flex justify-between items-center">
            <span className="text-xl font-bold text-green-600">
              ${postdata.price || "N/A"}
            </span>
            {!isowner && (
              <button
                onClick={handleAddtoCart}
                disabled={isadded}
                className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Add to Cart 🛒
              </button>
            )}
            {isowner && (
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Delete
              </button>
            )}
          </div>
        </div>

        {/* Uploaded Date */}

        <div className="p-4 border-t text-gray-500 text-sm text-center">
          {/* Uploaded on:{" "}
          {new Date(postdata.uploadedDate || Date.now()).toDateString()} */}
        </div>
      </div>
    </div>
  );
};

export default page;
