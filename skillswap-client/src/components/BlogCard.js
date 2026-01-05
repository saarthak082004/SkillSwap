// src/components/BlogCard.jsx
import React from "react";

const BlogCard = ({ blog, onDelete }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 mb-4 transition-transform transform hover:scale-105">
      <h3 className="text-xl font-semibold mb-2">{blog.title}</h3>
      <p className="text-gray-700 mb-3">{blog.content}</p>
      <p className="text-sm text-gray-400">Posted by: {blog.author || "Anonymous"}</p>
      <button
        onClick={() => onDelete(blog.id)}
        className="mt-3 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
      >
        Delete
      </button>
    </div>
  );
};

export default BlogCard;
