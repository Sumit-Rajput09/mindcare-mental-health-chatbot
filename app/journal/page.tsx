"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import Navbar from "@/components/Navbar";
import JournalBox from "@/components/JournalBox";

export default function JournalPage() {
  const router = useRouter();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.push("/login"); // ✅ NOT /chat
      }
    });

    return () => unsub();
  }, [router]);

  return (
    <>
      <Navbar />
      <section className="section">
        <h2>Daily Journal</h2>
        <JournalBox />
      </section>
    </>
  );
}
