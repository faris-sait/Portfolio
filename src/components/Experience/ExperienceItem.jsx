import { motion } from "framer-motion";

export default function ExperienceItem({ item, index }) {
  return (
    <motion.div
      className="exp-item"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
    >
      <div className="exp-item__dot" />
      <div className="exp-item__content">
        <h3 className="exp-item__role">{item.role}</h3>
        <p className="exp-item__company">
          {item.company} | {item.location} &bull; {item.period}
        </p>
        <ul className="exp-item__bullets">
          {item.bullets.map((bullet, i) => (
            <li key={i}>{bullet}</li>
          ))}
        </ul>
        <div className="exp-item__skills">
          <span className="exp-item__skills-label">Skills:</span>
          {item.skills.map((s) => (
            <span key={s} className="exp-item__skill-tag">
              {s}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
