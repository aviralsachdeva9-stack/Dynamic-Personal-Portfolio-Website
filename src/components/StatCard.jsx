// Props: label, value
export default function StatCard({ label, value }) {
  return (
    <div className="card stat"><h3>{value}</h3><p>{label}</p></div>
  );
}
