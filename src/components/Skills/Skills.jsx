import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading/SectionHeading";
import SkillBadge from "./SkillBadge";
import { skills } from "../../data/content";
import "./Skills.css";

export default function Skills() {
  const categories = Object.entries(skills);

  return (
    <section id="skills">
      <div className="container">
        <SectionHeading number="03" title="Skills" />
        <div className="skills-grid">
          {categories.map(([category, items], i) => (
            <motion.div
              key={category}
              className="skills-category"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <h3 className="skills-category__title">{category}</h3>
              <div className="skills-category__badges">
                {items.map((skill) => (
                  <SkillBadge
                    key={skill.name}
                    name={skill.name}
                    icon={skill.icon}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
