// src/pages/BlogPage.js
import React, { useEffect, useState } from "react";
import { db, auth } from "../utils/firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp,
  orderBy,
  query,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";

export default function BlogPage() {
  const [user] = useAuthState(auth);
  const [blogs, setBlogs] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null); // Track blog being edited

  // Fetch blogs in real-time
  useEffect(() => {
    const q = query(collection(db, "blogs"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      const arr = [];
      snap.forEach((d) => arr.push({ id: d.id, ...d.data() }));
      setBlogs(arr);
    });
    return () => unsub();
  }, []);

  // Add new blog
  const addBlog = async () => {
    if (!title.trim() || !content.trim() || !user) return;
    await addDoc(collection(db, "blogs"), {
      title: title.trim(),
      content: content.trim(),
      author: user.displayName || user.email || "Anonymous",
      uid: user.uid, // Track user id
      createdAt: serverTimestamp(),
    });
    setTitle("");
    setContent("");
  };

  // Delete blog
  const deleteBlog = async (id) => {
    const blogRef = doc(db, "blogs", id);
    await deleteDoc(blogRef);
  };

  // Start editing
  const startEdit = (blog) => {
    setEditingId(blog.id);
    setTitle(blog.title);
    setContent(blog.content);
  };

  // Save edited blog
  const saveEdit = async () => {
    if (!editingId || !title.trim() || !content.trim()) return;
    const blogRef = doc(db, "blogs", editingId);
    await updateDoc(blogRef, {
      title: title.trim(),
      content: content.trim(),
      updatedAt: serverTimestamp(),
    });
    setEditingId(null);
    setTitle("");
    setContent("");
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Community Blog</h1>

      {user ? (
        <div className="bg-white border rounded p-4 mb-6">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Blog title"
            className="w-full border rounded px-3 py-2 mb-2"
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write something..."
            className="w-full border rounded px-3 py-2 mb-3"
            rows={4}
          />
          {editingId ? (
            <div className="flex gap-2">
              <button
                onClick={saveEdit}
                className="px-4 py-2 bg-green-600 text-white rounded"
              >
                Save
              </button>
              <button
                onClick={() => { setEditingId(null); setTitle(""); setContent(""); }}
                className="px-4 py-2 bg-gray-400 text-white rounded"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={addBlog}
              className="px-4 py-2 bg-indigo-600 text-white rounded"
            >
              Post
            </button>
          )}
        </div>
      ) : (
        <p className="text-gray-500 mb-4">Login to post blogs.</p>
      )}

      {blogs.map((b) => (
        <div key={b.id} className="bg-white border rounded p-4 mb-3">
          <div className="text-xl font-semibold">{b.title}</div>
          <div className="text-gray-700 mt-1 whitespace-pre-wrap">{b.content}</div>
          <div className="text-xs text-gray-500 mt-2">by {b.author || "Anonymous"}</div>
          {user && user.uid === b.uid && (
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => startEdit(b)}
                className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => deleteBlog(b.id)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
