"use client";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";

export default function cms(){
const [posts, setPosts]=useState([]);
const [title, setTitle]= useState("");
const [description, setDescription]=useState("")
const [errors, setErrors] = useState({});

function formValidation (title) {
    const errors = {};
    if (title.length >=3 && title.length <= 100){
    errors.title = "Title Must be betweeen 3 and 100 characters";
    }
    setErrors(errors);
    return Object.keys(errors).length === 0;


}

useEffect(() => {
    fetchPosts();
},[]);

 

async function fetchPosts(){
    const {data} = await supabase
    .from("posts")
    .select("*")
    .order("id",{ascending: false});
    setPosts(data);
}
async function addPosts(){
    if (!formValidation(title)) return;
    await supabase.from("posts").insert([{title,description}]);
    setTitle("");
    setDescription("");
    formValidation();
    fetchPosts();
}

async function deletePosts(id){
    await supabase.from("post").delete().eq("id",id);
    fetchPosts();
}

return (
    <>
    <div className="mx-10">
        <h1 className="flex justify-center text-4xl font-bold my-5">
            Post Form 
        </h1>
        <div className="flex flex-col gap-2 justify-center">
            <label>Post Title</label>
         <input 
        className="border border-gray-500 rounded-lg px-2 py-1"
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
        /> 
        {errors.title && <p className="text-red-500">{errors.title}</p>}
         <label>Post Description</label>
         <input
         className="border border-gray-500 rounded-lg px-2 py-1"   
         value={description}
         onChange={(e)=> setDescription(e.target.value)}
         />
        </div>
         <button 
         className="border-2 border-green-500 py-1 px-2 my-5  "
         oneclick={addPosts}>
            Add Posts
            </button>
    </div>
    <button
          className="border-2 border-green-500 py-1 px-2 my-5 cursor-pointer hover:bg-gray-300 rounded-lg"
          onClick={addPosts}
        ></button>

    {/* fetch Posts Section */}
   <h1 className="flex justify-center text-4xl font-bold my-5">
    Post Management 
    </h1>
    <div className="grid grid-cols-3 gap-4 mx-10" >
    {posts.map((post) => (
          <>
        <div className=" border-2 border-gray-500 shadow-lg p-5 rounded-lg">
       <div className="text-xl font-bold my-5">{post.title}</div>
        <div className="text-black line-clamp-2">{post.description}</div>
        <button 
        className="border-2 border-red-500 py-1 px-1 cursor-pointer hover:bg-gray-300 rounded-lg mt-2"
        oneclick={() => deletePosts(post.id)}>
            Delete
        </button>
        </div>
        
        </>
    ))}
    </div>
    </>
);

}

