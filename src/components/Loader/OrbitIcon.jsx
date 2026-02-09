import { motion } from "framer-motion";

export default function OrbitIcon({ Icon, size, index, total }) {
  // Golden angle distribution for natural, non-overlapping spread
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const angle = index * goldenAngle;
  // Vary radius more - inner ring close, outer ring far, matching original's cloud spread
  const ring = Math.floor(index / 8);
  const radius = 120 + ring * 80 + ((index * 17) % 50);

  const baseX = Math.cos(angle) * radius;
  const baseY = Math.sin(angle) * radius * 0.75; // slightly squished vertically

  // Independent random drift for organic feel
  const driftDuration = 4 + (index * 1.7) % 3;
  const driftX = 25 + (index * 13) % 35;
  const driftY = 20 + (index * 11) % 30;
  // All icons appear within ~0.5s of each other (fast stagger)
  const delay = index * 0.02;

  return (
    <motion.div
      className="orbit-icon"
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        fontSize: size,
      }}
      initial={{
        x: 0,
        y: 0,
        opacity: 0,
        scale: 0,
      }}
      animate={{
        x: [
          baseX,
          baseX + driftX,
          baseX - driftX * 0.7,
          baseX + driftX * 0.4,
          baseX,
        ],
        y: [
          baseY,
          baseY - driftY,
          baseY + driftY * 0.8,
          baseY - driftY * 0.3,
          baseY,
        ],
        opacity: 1,
        scale: 1,
      }}
      transition={{
        x: {
          duration: driftDuration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay,
        },
        y: {
          duration: driftDuration * 1.2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay + 0.2,
        },
        opacity: { duration: 0.35, delay: 0.15 + delay },
        scale: { duration: 0.35, delay: 0.15 + delay, ease: "backOut" },
      }}
    >
      <Icon />
    </motion.div>
  );
}
