import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiDownload, FiX } from "react-icons/fi";

export default function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      className="project-modal__overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        className="project-modal"
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="project-modal__close" onClick={onClose}>
          <FiX />
        </button>

        {project.image ? (
          <div className="project-modal__image">
            <img src={project.image} alt={project.title} />
          </div>
        ) : (
          <div
            className="project-modal__image"
            style={{ background: project.gradient }}
          >
            <span className="project-card__image-text">{project.title}</span>
          </div>
        )}

        <div className="project-modal__body">
          <div className="project-modal__header">
            <h2 className="project-modal__title">{project.title}</h2>
            <div className="project-modal__links">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <FiGithub /> GitHub
                </a>
              )}
              {project.demo && (
                project.demo.endsWith(".exe") ? (
                  <a href={project.demo} download>
                    <FiDownload /> Download
                  </a>
                ) : (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <FiExternalLink /> Live Demo
                  </a>
                )
              )}
            </div>
          </div>

          <p className="project-modal__subtitle">{project.subtitle}</p>

          <div className="project-card__tech">
            {project.tech.map((t) => (
              <span key={t} className="project-card__tech-tag">
                {t}
              </span>
            ))}
          </div>

          <p className="project-modal__desc">{project.description}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
