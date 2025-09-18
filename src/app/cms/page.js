"use client";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Cms() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});

  function formValidation(t) {
    const errs = {};
    const len = t.trim().length;
    if (len < 3 || len > 100) {
      errs.title = "Title must be between 3 and 100 characters";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .order("id", { ascending: false });

    if (!error) setPosts(data || []);
  }

  async function addPosts() {
    if (!formValidation(title)) return;

    const { error } = await supabase
      .from("posts")
      .insert([{ title: title.trim(), description: description.trim() }]);

    if (error) {
      setErrors((prev) => ({ ...prev, submit: error.message }));
      return;
    }

    setTitle("");
    setDescription("");
    setErrors({});
    fetchPosts();
  }

  async function deletePosts(id) {
    const { error } = await supabase.from("posts").delete().eq("id", id);
    if (!error) fetchPosts();
  }

  return (
    <>
      <div className="mx-10">
        <h1 className="flex justify-center text-4xl font-bold my-5">Post Form</h1>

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
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {errors.submit && (
          <p className="text-red-500 mt-2">Submit error: {errors.submit}</p>
        )}

        <button
          className="border-2 border-green-500 py-1 px-2 my-5 cursor-pointer hover:bg-gray-300 rounded-lg"
          onClick={addPosts}
        >
          Add Post
        </button>
      </div>

      {/* Fetch Posts Section */}
      <h1 className="flex justify-center text-4xl font-bold my-5">
        Post Management
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mx-10">
        {posts.map((post) => (
          <div
            key={post.id}
            className="border-2 border-gray-500 shadow-lg p-5 rounded-lg"
          >
            <div className="text-xl font-bold my-2">{post.title}</div>
            <div className="text-black line-clamp-2">{post.description}</div>
            <button
              className="border-2 border-red-500 py-1 px-2 cursor-pointer hover:bg-gray-300 rounded-lg mt-3"
              onClick={() => deletePosts(post.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
