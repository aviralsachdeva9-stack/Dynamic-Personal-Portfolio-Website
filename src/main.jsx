import { createRoot } from "react-dom/client";
import { projects, skillGroups, experience, achievements, stats } from "./data/portfolio";
import StatCard from "./components/StatCard";
import SkillGroup from "./components/SkillGroup";
import ProjectCard from "./components/ProjectCard";
import TimelineItem from "./components/TimelineItem";
import AchievementCard from "./components/AchievementCard";
import "./css/style.css";
import "./css/responsive.css";
import "./js/script.js";

// index.html has empty boxes (root divs). React fills each box with a list of components.
const show = (id, ui) => createRoot(document.getElementById(id)).render(ui);

show("stats-root", <div className="grid four">{stats.map((s) => <StatCard key={s.label} label={s.label} value={s.value} />)}</div>);
show("skills-root", <div className="grid">{skillGroups.map((g) => <SkillGroup key={g.title} title={g.title} items={g.items} />)}</div>);
show("projects-root", <div className="grid">{projects.map((p) => (
  <ProjectCard key={p.id} title={p.title} category={p.category} description={p.description} tech={p.tech} highlight={p.highlight} />
))}</div>);
show("experience-root", <div className="timeline">{experience.map((e) => <TimelineItem key={e.title} period={e.period} title={e.title} place={e.place} points={e.points} />)}</div>);
show("achievements-root", <div className="grid">{achievements.map((a) => <AchievementCard key={a.title} title={a.title} text={a.text} date={a.date} />)}</div>);
