import { motion } from "framer-motion";
import "./SectionHeading.css";

export default function SectionHeading({ number, title }) {
  return (
    <motion.h2
      className="section-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      <span className="section-number">{number}.</span> {title}
    </motion.h2>
  );
}
