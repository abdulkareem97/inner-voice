// components/CharacterCard.tsx
"use client";

import { motion } from "framer-motion";

export default function CharacterCard({
  type,
  message,
  image,
}: {
  type: "angel" | "devil";
  message: string;
  image: string;
}) {
  const isAngel = type === "angel";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: message ? 1 : 0.4, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`flex flex-col items-center justify-between p-6 rounded-2xl backdrop-blur-xl border 
        ${
          isAngel
            ? "bg-white/10 border-blue-300/20"
            : "bg-white/10 border-red-300/20"
        }`}
    >
      <img
        src={image}
        alt={type}
        className="w-24 h-24 object-contain mb-4"
      />

      <h2
        className={`text-xl font-bold ${
          isAngel ? "text-blue-400" : "text-red-400"
        }`}
      >
        {isAngel ? "Angel 😇" : "Devil 😈"}
      </h2>

      <p className="text-sm text-center mt-3 text-gray-200 min-h-[40px]">
        {message || "...waiting"}
      </p>
    </motion.div>
  );
}