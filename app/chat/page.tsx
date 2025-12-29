"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function Chat() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // 🔐 Protect route
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) router.push("/login");
    });

    return () => unsub();
  }, [router]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, "You: " + input]);
    setLoading(true);

    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: input }),
    });

    const data = await res.json();
    setMessages((prev) => [...prev, "MindCare: " + data.reply]);

    setInput("");
    setLoading(false);
  };

  return (
    <section className="section">
      <h2>AI Mental Health Chat</h2>

      <div className="card" style={{ minHeight: 300, marginBottom: 20 }}>
        {messages.map((msg, i) => (
          <p key={i}>{msg}</p>
        ))}
        {loading && <p>Thinking...</p>}
      </div>

      <input
        className="journal-box"
        placeholder="Tell me how you feel..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button className="btn-primary" onClick={sendMessage}>
        Send
      </button>
    </section>
  );
}
