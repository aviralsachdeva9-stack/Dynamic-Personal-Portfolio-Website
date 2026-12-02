// Props: period, title, place, points
export default function TimelineItem({ period, title, place, points }) {
  return (
    <div className="timeline-item">
      <span className="period">{period}</span>
      <h3>{title}</h3>
      {place && <p className="muted">{place}</p>}
      <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
    </div>
  );
}
