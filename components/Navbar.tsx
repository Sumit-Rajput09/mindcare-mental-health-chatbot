"use client";

import Link from "next/link";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const logout = async () => {
    await signOut(auth);
    router.push("/login"); // ✅ ALWAYS login
  };

  return (
    <header className="navbar">
      <div className="logo">MindCare</div>

      <nav>
        <Link href="/">Home</Link>
        <Link href="/chat">Chat</Link>
        <Link href="/journal">Journal</Link>
        <Link href="/mood">Mood</Link>

        <button className="btn-outline" onClick={logout}>
          Login
        </button>
      </nav>
    </header>
  );
}
