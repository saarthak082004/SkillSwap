// src/pages/SignupPage.js
import React, { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, db } from "../utils/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function SignupPage(){
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [loading,setLoading]=useState(false);
  const navigate = useNavigate();

  const submit = async (e)=>{
    e.preventDefault();
    if(loading) return;
    setLoading(true);
    try{
      const cred = await createUserWithEmailAndPassword(auth,email,password);
      await updateProfile(cred.user, { displayName: name });
      await setDoc(doc(db,"users",cred.user.uid), {
        name, email, skillsHave: [], skillsWant: [], createdAt: new Date().toISOString()
      });
      navigate("/profile");
    }catch(err){ alert(err.message); }
    setLoading(false);
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-50">
      <form onSubmit={submit} className="bg-white p-6 rounded shadow w-full max-w-sm">
        <h2 className="text-xl font-bold mb-4">Create account</h2>
        <input className="w-full border rounded px-3 py-2 mb-3" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} required />
        <input className="w-full border rounded px-3 py-2 mb-3" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input className="w-full border rounded px-3 py-2 mb-4" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button className={`w-full py-2 rounded ${loading?'bg-gray-400':'bg-indigo-600 text-white'}`} disabled={loading}>
          {loading? "Signing up..." : "Sign Up"}
        </button>
      </form>
    </div>
  );
}
