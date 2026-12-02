import SkillChip from "./SkillChip";
// Props: title, items
export default function SkillGroup({ title, items }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <ul className="chips">{items.map((s) => <SkillChip key={s} name={s} />)}</ul>
    </div>
  );
}
