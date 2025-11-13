import { motion } from "framer-motion";

export default function AnimatedFire({ size = 40 }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{
        scale: [1, 1.08, 0.98, 1],
        filter: [
          "drop-shadow(0 2px 8px #ffb74d22)",
          "drop-shadow(0 6px 20px #ffb74d99)",
          "drop-shadow(0 2px 8px #ffb74d22)"
        ]
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut"
      }}
      style={{ display: "block" }}
    >
      <path d="M30 4C26 14 38 19 32 34c-2 5-7 5-7 10 0 5 4.5 10 10 10s10-5 10-10c0-7-6-9-6-18C39 11 34 7 30 4z" fill="#ffa726"/>
      <path d="M32 18c1.5 8-3.5 10-3.5 16 0 3.5 3.5 4 3.5 7 0 3-2.5 6-6 6s-6-3-6-6c0-4 4-5 4-10 0-7-6-10-6-15 0-6 7-11 11-7z" fill="#ffeb3b" opacity="0.82"/>
    </motion.svg>
  );
}