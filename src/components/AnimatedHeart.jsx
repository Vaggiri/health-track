import { motion } from "framer-motion";

export default function AnimatedHeart({ size = 38 }) {
  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      whileHover={{ scale: 1.07 }}
      initial={{ scale: 1 }}
      animate={{ scale: [1, 1.15, 1], fill: ["#ea4c6e", "#f96292", "#ea4c6e"] }}
      transition={{ repeat: Infinity, duration: 0.9, repeatType: "loop", ease: "easeInOut" }}
      style={{ display: "block" }}
    >
      <path d="M24 44s-12.6-9.38-16.95-14.35C3.14 26.34 2 23.9 2 21.28 2 15.01 7.17 10 13.25 10 16.53 10 19.58 11.77 21.07 14.42a2 2 0 0 0 3.86 0C28.42 11.77 31.47 10 34.75 10c6.08 0 11.25 5.01 11.25 11.28 0 2.62-1.14 5.06-5.05 8.37C36.6 34.62 24 44 24 44z"/>
    </motion.svg>
  );
}