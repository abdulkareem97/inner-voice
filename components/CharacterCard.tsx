"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";


import AngelImg from "@/public/assets/images/angel.png"
import DevilImg from "@/public/assets/images/devil.png"

export default function CharacterCard({
  observer,
  onRemove,
}: {
  observer: any;
  onRemove: (id: number) => void;
}) {
  const isAngel = observer.type === "angel";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.7 }}
      className={`relative p-6 rounded-2xl backdrop-blur-xl border
        ${isAngel ? "border-blue-300/20" : "border-red-300/20"}
        bg-white/10`}
    >
      {/* ❌ Remove */}
      <button
        onClick={() => onRemove(observer.id)}
        className="absolute top-3 right-3 text-gray-400 hover:text-white"
      >
        <X size={18} />
      </button>

      <div className="flex flex-col items-center">
        <img
          src={isAngel ? AngelImg.src : DevilImg.src}
          className="w-20 h-20 mb-3"
        />

        <h2
          className={`font-bold ${
            isAngel ? "text-blue-400" : "text-red-400"
          }`}
        >
          {isAngel ? "Angel 😇" : "Devil 😈"}
        </h2>

        <p className="text-sm mt-2 text-center text-gray-200">
          {observer.message || "...waiting"}
        </p>
      </div>
    </motion.div>
  );
}