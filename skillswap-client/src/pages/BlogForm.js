import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, deleteDoc, doc, query, orderBy } from "firebase/firestore";
import BlogForm from "../components/BlogForm";

const BlogPage = () => {
  const [blogs, setBlogs] = useState([]);

  const fetchBlogs = async () => {
    const q = query(collection(db, "blogs"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    const blogsData = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setBlogs(blogsData);
  };

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "blogs", id));
      fetchBlogs(); // Refresh after deletion
    } catch (error) {
      console.error("Error deleting blog:", error);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Community Blog</h1>
      <BlogForm onPost={fetchBlogs} />

      {blogs.map((blog) => (
        <div key={blog.id} className="bg-gray-100 p-4 rounded shadow mb-4">
          <h2 className="text-xl font-semibold">{blog.title}</h2>
          <p className="text-gray-700 mt-2">{blog.content}</p>
          <p className="text-sm text-gray-500 mt-1">
            {blog.createdAt?.toDate().toLocaleString()}
          </p>
          <button
            onClick={() => handleDelete(blog.id)}
            className="mt-2 text-sm text-red-600 hover:underline"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default BlogPage;
