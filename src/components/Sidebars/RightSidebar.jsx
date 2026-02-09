import { motion } from "framer-motion";
import { personalInfo } from "../../data/content";
import "./Sidebars.css";

export default function RightSidebar() {
  return (
    <motion.div
      className="sidebar sidebar--right"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.5 }}
    >
      <a href={`mailto:${personalInfo.email}`} className="sidebar__email">
        {personalInfo.email}
      </a>
      <div className="sidebar__line" />
    </motion.div>
  );
}
