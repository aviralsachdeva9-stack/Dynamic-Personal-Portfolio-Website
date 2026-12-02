// Props: title, text, date
export default function AchievementCard({ title, text, date }) {
  return (
    <div className="card">
      <span className="period">{date}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
