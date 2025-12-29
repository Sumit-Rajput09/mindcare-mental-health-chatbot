"use client";
import { useState } from "react";

export default function JournalBox() {
  const [entry, setEntry] = useState("");

  return (
    <div>
      <textarea
        className="journal-box"
        placeholder="Write how you feel today..."
        value={entry}
        onChange={(e) => setEntry(e.target.value)}
      />
      <button className="btn-primary">
        Save Entry
      </button>
    </div>
  );
}
