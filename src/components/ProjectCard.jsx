import TechTag from "./TechTag";
import { categoryLabels } from "../data/portfolio";
// Props: title, category, description, tech, highlight
export default function ProjectCard({ title, category, description, tech, highlight }) {
  // the filter in script.js reads these two data- attributes
  const search = (title + " " + description + " " + tech.join(" ")).toLowerCase();
  return (
    <article className="card project-card" data-category={category} data-search={search}>
      <span className="badge">{categoryLabels[category]}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <ul className="tags">{tech.map((t) => <TechTag key={t} name={t} />)}</ul>
      {highlight && <p className="highlight">★ {highlight}</p>}
    </article>
  );
}
