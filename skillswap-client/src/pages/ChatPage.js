// src/pages/ChatPage.js
import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { db, auth } from "../utils/firebase";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  doc,
  getDoc,
  setDoc
} from "firebase/firestore";

export default function ChatPage() {
  const { id: chatId } = useParams(); // App route: /chat/:id
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef();

  // Ensure chat doc exists (participants created by MatchmakingPage)
  useEffect(() => {
    if (!chatId) return;
    (async () => {
      try {
        const chatDocRef = doc(db, "chats", chatId);
        const snap = await getDoc(chatDocRef);
        if (!snap.exists()) {
          // Create minimal chat doc so rules/readers have reference.
          await setDoc(chatDocRef, { participants: [], createdAt: serverTimestamp() });
        }
      } catch (err) {
        console.error("create chat doc error:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [chatId]);

  // Subscribe to messages in this chat (real-time)
  useEffect(() => {
    if (!chatId) return;
    const q = query(collection(db, "chats", chatId, "messages"), orderBy("createdAt", "asc"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const msgs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setMessages(msgs);
        // scroll to bottom
        setTimeout(() => scrollRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
      },
      (err) => {
        console.error("messages onSnapshot error:", err);
      }
    );
    return () => unsub();
  }, [chatId]);

  // send message
  const sendMessage = async (e) => {
    e?.preventDefault();
    if (!text.trim()) return;
    if (!auth.currentUser) {
      alert("Please login to send messages.");
      return;
    }
    try {
      await addDoc(collection(db, "chats", chatId, "messages"), {
        sender: auth.currentUser.uid,
        text: text.trim(),
        createdAt: serverTimestamp(),
      });
      setText("");
    } catch (err) {
      console.error("send message error:", err);
      alert("Failed to send message. Check console.");
    }
  };

  if (!chatId) return <div className="p-6">Invalid chat id.</div>;
  if (loading) return <div className="p-6">Loading chat...</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Chat</h2>

      <div className="border rounded-lg bg-gray-50 h-[60vh] p-4 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 mt-12">No messages yet — say hi 👋</div>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={`mb-3 max-w-[80%] ${m.sender === auth.currentUser?.uid ? "ml-auto text-right" : ""}`}
            >
              <div
                className={`inline-block px-3 py-2 rounded ${
                  m.sender === auth.currentUser?.uid ? "bg-indigo-600 text-white" : "bg-white border"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))
        )}
        <div ref={scrollRef} />
      </div>

      <form onSubmit={sendMessage} className="mt-4 flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 border rounded px-3 py-2"
          placeholder="Type a message..."
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Send
        </button>
      </form>
    </div>
  );
}
