// src/components/BlogForm.jsx
import React, { useState } from "react";
import { db } from "../utils/firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

const BlogForm = ({ onPost }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) {
      alert("Please fill in all fields");
      return;
    }

    try {
       const docRef = await addDoc(collection(db, "blogs"), {
        title,
        content,
        createdAt: Timestamp.now(),
      });
      setTitle("");
      setContent("");
      if (onPost) onPost(); // Refresh blog list
      alert("Blog posted successfully!");
    } catch (error) {
      console.error("Error adding blog: ", error);
      alert("Failed to post blog");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto my-6 p-4 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Post a Blog</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border px-3 py-2 mb-3 rounded"
      />
      <textarea
        placeholder="Write your blog..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full border px-3 py-2 mb-3 rounded h-32"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Post Blog
      </button>
    </form>
  );
};

export default BlogForm;
