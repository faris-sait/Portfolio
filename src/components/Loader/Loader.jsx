import { motion } from "framer-motion";
import HexLogo from "./HexLogo";
import OrbitIcon from "./OrbitIcon";
import loaderIcons from "../../data/loaderIcons";
import "./Loader.css";

export default function Loader({ onComplete }) {
  return (
    <motion.div
      className="loader-overlay"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      onAnimationComplete={(definition) => {
        // triggered by exit
      }}
    >
      <div className="loader-container">
        <HexLogo />
        {loaderIcons.map((item, i) => (
          <OrbitIcon
            key={item.label}
            Icon={item.Icon}
            size={item.size}
            index={i}
            total={loaderIcons.length}
          />
        ))}
      </div>
    </motion.div>
  );
}
