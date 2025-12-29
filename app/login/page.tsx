"use client";

import { signInAnonymously } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const login = async () => {
    try {
      await signInAnonymously(auth);
      router.push("/chat");
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return (
    <section className="section">
      <h2>Welcome to MindCare</h2>

      <button className="btn-primary" onClick={login}>
        Continue Anonymously
      </button>
    </section>
  );
}
