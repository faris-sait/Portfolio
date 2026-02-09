import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";
import { personalInfo } from "../../data/content";
import "./Sidebars.css";

const socials = [
  { Icon: FiGithub, href: personalInfo.github, label: "GitHub" },
  { Icon: FiLinkedin, href: personalInfo.linkedin, label: "LinkedIn" },
  { Icon: FiMail, href: `mailto:${personalInfo.email}`, label: "Email" },
  { Icon: FiPhone, href: `tel:${personalInfo.phone}`, label: "Phone" },
];

export default function LeftSidebar() {
  return (
    <motion.div
      className="sidebar sidebar--left"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.5 }}
    >
      <div className="sidebar__icons">
        {socials.map(({ Icon, href, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar__icon"
            aria-label={label}
          >
            <Icon />
          </a>
        ))}
      </div>
      <div className="sidebar__line" />
    </motion.div>
  );
}
