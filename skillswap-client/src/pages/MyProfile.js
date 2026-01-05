// src/pages/MyProfile.js
import React, { useEffect, useState } from "react";
import { auth, db } from "../utils/firebase";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";
import { SKILLS } from "../data/skills";

export default function MyProfile() {
  const [user, loadingUser] = useAuthState(auth);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      if (!user) {
        setProfile(null);
        setLoading(false);
        return;
      }
      const ref = doc(db, "users", user.uid);
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        // create basic profile doc
        await setDoc(ref, {
          name: user.displayName || "",
          email: user.email || "",
          skillsHave: [],
          skillsWant: [],
          createdAt: new Date().toISOString()
        });
        setProfile({ name: user.displayName || "", email: user.email || "", skillsHave: [], skillsWant: [] });
      } else {
        setProfile(snap.data());
      }
      setLoading(false);
    };
    load();
  }, [user]);

  const toggleSkill = (field, id) => {
    if (!profile) return;
    const setS = new Set(profile[field] || []);
    if (setS.has(id)) setS.delete(id);
    else setS.add(id);
    setProfile({ ...profile, [field]: Array.from(setS) });
  };

  const handleSave = async () => {
    if (!user || !profile) return;
    setSaving(true);
    const ref = doc(db, "users", user.uid);
    await updateDoc(ref, {
      name: profile.name || user.displayName || "",
      skillsHave: profile.skillsHave || [],
      skillsWant: profile.skillsWant || []
    });
    setSaving(false);
    alert("Profile saved");
  };

  if (loadingUser || loading) return <div className="p-6">Loading profile...</div>;
  if (!user) return <div className="p-6">Please login to view your profile.</div>;

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow">
        <div className="flex items-center gap-4">
          <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-xl font-bold">
            {profile?.name?.charAt(0)?.toUpperCase() || user.email?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <div>
            <h2 className="text-2xl font-semibold">{profile?.name || "No name"}</h2>
            <p className="text-sm text-gray-500">{profile?.email || user.email}</p>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="font-semibold mb-2">Skills you can teach</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {SKILLS.map(s => {
              const selected = profile?.skillsHave?.includes(s.id);
              return (
                <button
                  key={s.id}
                  onClick={() => toggleSkill("skillsHave", s.id)}
                  className={`px-3 py-2 rounded border ${selected ? "bg-indigo-600 text-white" : "bg-gray-100"}`}
                >
                  {s.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6">
          <h3 className="font-semibold mb-2">Skills you want to learn</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {SKILLS.map(s => {
              const selected = profile?.skillsWant?.includes(s.id);
              return (
                <button
                  key={s.id}
                  onClick={() => toggleSkill("skillsWant", s.id)}
                  className={`px-3 py-2 rounded border ${selected ? "bg-green-600 text-white" : "bg-gray-100"}`}
                >
                  {s.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button onClick={handleSave} disabled={saving} className={`px-4 py-2 rounded ${saving ? "bg-gray-300" : "bg-indigo-600 text-white"}`}>
            {saving ? "Saving..." : "Save profile"}
          </button>
        </div>
      </div>
    </div>
  );
}
