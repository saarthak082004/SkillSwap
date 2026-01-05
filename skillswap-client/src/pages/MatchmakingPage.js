// src/pages/MatchmakingPage.js
import React, { useEffect, useState } from "react";
import { db, auth } from "../utils/firebase";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  where,
  setDoc,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function normalizeSkills(value) {
  // Accept array or comma-separated string; return lowercased array without empties
  if (!value) return [];
  if (Array.isArray(value)) return value.map((s) => String(s).trim().toLowerCase()).filter(Boolean);
  return String(value)
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

export default function MatchmakingPage() {
  const [currentUser, setCurrentUser] = useState(null);
  const [myProfile, setMyProfile] = useState(null);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // wait for auth
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubAuth();
  }, []);

  // fetch my profile doc once auth ready; listen for changes
  useEffect(() => {
    if (!currentUser) {
      setMyProfile(null);
      setLoading(false);
      return;
    }

    const myDocRef = doc(db, "users", currentUser.uid);
    // try getDoc first, then also subscribe to realtime updates
    let unsub = () => {};
    (async () => {
      try {
        const snap = await getDoc(myDocRef);
        if (snap.exists()) {
          const data = snap.data();
          // normalize fields to arrays/lowercase
          data._teach = normalizeSkills(data.teach || data.skillsTeach || data.skillsHave);
          data._want = normalizeSkills(data.want || data.skillsWant);
          setMyProfile(data);
        } else {
          // no profile found
          setMyProfile(null);
        }

        // realtime listener for my profile (keeps UI consistent if user edits)
        unsub = onSnapshot(myDocRef, (d) => {
          if (d.exists()) {
            const data = d.data();
            data._teach = normalizeSkills(data.teach || data.skillsTeach || data.skillsHave);
            data._want = normalizeSkills(data.want || data.skillsWant);
            setMyProfile(data);
          } else {
            setMyProfile(null);
          }
        });
      } catch (err) {
        console.error("Error loading my profile:", err);
        setMyProfile(null);
      } finally {
        setLoading(false);
      }
    })();

    return () => unsub();
  }, [currentUser]);

  // find matches (listens to users collection)
  useEffect(() => {
    if (!myProfile || !currentUser) {
      setMatches([]);
      return;
    }

    // require at least one teach or want item to attempt matching
    if (!myProfile._teach.length && !myProfile._want.length) {
      setMatches([]);
      return;
    }

    const usersRef = collection(db, "users");
    const unsub = onSnapshot(usersRef, (snap) => {
      const docs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      const found = docs.filter((u) => {
        // skip myself
        if (u.uid === currentUser.uid || u.id === currentUser.uid) return false;

        const teach = normalizeSkills(u.teach || u.skillsTeach || u.skillsHave);
        const want = normalizeSkills(u.want || u.skillsWant);

        // matching rule (one-way OR two-way): 
        // show if they teach something I want OR they want something I teach
        const theyTeachWhatIWant = myProfile._want.some((s) => teach.includes(s));
        const theyWantWhatITeach = myProfile._teach.some((s) => want.includes(s));

        // you can require both true if you want strict swaps; here we use OR to maximize matches
        return theyTeachWhatIWant || theyWantWhatITeach;
      });

      // keep original casing for display (use doc data), but matches array contains doc data
      setMatches(found);
    }, (err) => {
      console.error("Error listening users:", err);
    });

    return () => unsub();
  }, [myProfile, currentUser]);

  const startChat = async (match) => {
    if (!currentUser) return;
    // consistent chat id for pair
    const a = currentUser.uid;
    const b = match.uid || match.id;
    const chatId = a < b ? `${a}_${b}` : `${b}_${a}`;

    // create chat doc (if not exists) with participants (merge to not overwrite)
    try {
      await setDoc(doc(db, "chats", chatId), {
        participants: [a, b],
        updatedAt: new Date()
      }, { merge: true });
    } catch (err) {
      console.error("Failed to create chat doc:", err);
    }

    navigate(`/chat/${chatId}`);
  };

  if (loading) return <div className="p-6 text-center">Loading your profile...</div>;
  if (!currentUser) return <div className="p-6 text-center">Please log in to see matches.</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Skill Matches</h1>

      <div className="bg-gray-100 p-4 rounded mb-6">
        <h3 className="font-semibold">Your profile</h3>
        <div>What you teach: {(myProfile?._teach || []).map(s => s).join(", ") || "—"}</div>
        <div>What you want: {(myProfile?._want || []).map(s => s).join(", ") || "—"}</div>
      </div>

      {matches.length === 0 ? (
        <p className="text-gray-500">No matches found yet — try editing your profile skills.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {matches.map((m) => (
            <div key={m.id} className="bg-white p-4 rounded shadow flex justify-between items-start">
              <div>
                <div className="font-semibold text-lg">{m.name || m.displayName || "User"}</div>
                <div className="text-sm text-gray-600">{m.email || ""}</div>
                <div className="mt-2 text-sm"><strong>Teaches:</strong> {(m.teach || m.skillsTeach || m.skillsHave || []).join?.(", ") || (m.teach || "—")}</div>
                <div className="text-sm"><strong>Wants:</strong> {(m.want || m.skillsWant || []).join?.(", ") || (m.want || "—")}</div>
              </div>
              <div>
                <button onClick={() => startChat(m)} className="bg-blue-600 text-white px-3 py-2 rounded">
                  Chat
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
