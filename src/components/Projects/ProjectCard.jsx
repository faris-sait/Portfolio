import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiDownload } from "react-icons/fi";

export default function ProjectCard({ project, index, onClick }) {
  return (
    <motion.div
      className="project-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      onClick={onClick}
    >
      {project.image ? (
        <div className="project-card__image">
          <img src={project.image} alt={project.title} className="project-card__img" />
        </div>
      ) : (
        <div
          className="project-card__image"
          style={{ background: project.gradient }}
        >
          <span className="project-card__image-text">{project.title}</span>
        </div>
      )}

      <div className="project-card__content">
        <div className="project-card__header">
          <h3 className="project-card__title">
            {project.title}
          </h3>
          <div className="project-card__links">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                onClick={(e) => e.stopPropagation()}
              >
                <FiGithub />
              </a>
            )}
            {project.demo && (
              project.demo.endsWith(".exe") ? (
                <a
                  href={project.demo}
                  download
                  aria-label="Download"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FiDownload />
                </a>
              ) : (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Demo"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FiExternalLink />
                </a>
              )
            )}
          </div>
        </div>

        <p className="project-card__subtitle">{project.subtitle}</p>

        <div className="project-card__tech">
          {project.tech.map((t) => (
            <span key={t} className="project-card__tech-tag">
              {t}
            </span>
          ))}
        </div>

        <p className="project-card__desc">{project.description}</p>

        <span className="project-card__more">Show More</span>
      </div>
    </motion.div>
  );
}
