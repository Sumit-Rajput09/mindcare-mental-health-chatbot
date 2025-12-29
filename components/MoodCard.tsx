export default function MoodCard({ emoji, label, count }: any) {
  return (
    <div className="card">
      <h2 style={{ fontSize: "40px" }}>{emoji}</h2>
      <p>{label}</p>
      <strong>{count} times</strong>
    </div>
  );
}
