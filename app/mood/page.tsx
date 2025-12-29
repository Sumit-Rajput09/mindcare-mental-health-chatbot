"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import Navbar from "@/components/Navbar";

export default function MoodPage() {
  const router = useRouter();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.push("/login"); // ✅ ONLY login
      }
    });

    return () => unsub();
  }, [router]);

  return (
    <>
      <Navbar />
      <section className="section">
        <h2>Mood Tracker</h2>
        <p>Select how you feel today 😊</p>
        {/* your mood UI here */}
      </section>
    </>
  );
}
