
export default function Footer() {
  return (
    <footer>
      <div style={{ maxWidth: "1100px", margin: "auto" }}>
        <h3 style={{ marginBottom: 10 }}>MindCare</h3>

        <p style={{ maxWidth: 500, margin: "10px auto", fontSize: 14 }}>
          MindCare is an AI-powered mental wellness platform helping students
          and professionals track moods, journal thoughts, and get emotional
          support safely.
        </p>

        <div style={{ marginTop: 15 }}>
          <a href="/" style={{ margin: "0 10px" }}>Home</a>
          <a href="/journal" style={{ margin: "0 10px" }}>Journal</a>
          <a href="/mood" style={{ margin: "0 10px" }}>Mood</a>
          <a href="/chat" style={{ margin: "0 10px" }}>Chat</a>
        </div>

        <p style={{ marginTop: 20, fontSize: 13 }}>
          © {new Date().getFullYear()} MindCare • Built for HackXSprint @ GGV
        </p>
      </div>
    </footer>
  );
}
