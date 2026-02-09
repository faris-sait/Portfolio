import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import SectionHeading from "../SectionHeading/SectionHeading";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { projects } from "../../data/content";
import "./Projects.css";

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects">
      <div className="container">
        <SectionHeading number="02" title="Projects" />
        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
              onClick={() => setSelected(project)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
