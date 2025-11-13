import { motion } from "framer-motion";

export default function AnimatedLungs({ size = 38 }) {
  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      initial={false}
      animate={{
        scaleY: [1, 1.18, 1], // Lungs expansion
        opacity: [0.89, 1, 0.89]
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut"
      }}
    >
      <g>
        <ellipse cx="17" cy="28" rx="9" ry="14" fill="#00c897" opacity="0.7" />
        <ellipse cx="31" cy="28" rx="9" ry="14" fill="#00c897" opacity="0.8" />
        <rect x="22" y="18" width="4" height="17" rx="2" fill="#168082" />
      </g>
    </motion.svg>
  );
}