import { motion } from "framer-motion";

export default function HexLogo() {
  return (
    <motion.div
      className="hex-logo"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <svg
        width="80"
        height="90"
        viewBox="0 0 80 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M40 2L76 23.5V66.5L40 88L4 66.5V23.5L40 2Z"
          stroke="var(--accent)"
          strokeWidth="3"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
        <text
          x="40"
          y="52"
          textAnchor="middle"
          fill="var(--accent)"
          fontFamily="'Fira Code', monospace"
          fontSize="22"
          fontWeight="600"
        >
          MFS
        </text>
      </svg>
    </motion.div>
  );
}
