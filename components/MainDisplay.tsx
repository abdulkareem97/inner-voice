"use client";

import { useState } from "react";
import CharacterCard from "@/components/CharacterCard";
import { motion, AnimatePresence } from "framer-motion";


let idCounter = 0;

export default function Home() {
    const [observers, setObservers] = useState<any[]>([]);

    // 🔥 Add observer
    const addObserver = (type: "angel" | "devil") => {
        setObservers((prev) => [
            ...prev,
            { id: idCounter++, type, message: "" },
        ]);
    };

    // ❌ Remove observer
    const removeObserver = (id: number) => {
        setObservers((prev) => prev.filter((o) => o.id !== id));
    };

    // 🔔 Notify all
    const notify = () => {
        setObservers((prev) =>
            prev.map((o) => ({
                ...o,
                message:
                    o.type === "angel"
                        ? angelLines[Math.floor(Math.random() * angelLines.length)]
                        : devilLines[Math.floor(Math.random() * devilLines.length)],
            }))
        );

        setTimeout(() => {
            setObservers((prev) =>
                prev.map((o) => ({ ...o, message: "" }))
            );
        }, 4000);
    };

    const angelLines = [
        "Start now, win later 🚀",
        "Consistency = success 💯",
        "Just 1 hour can change everything ⏳",
        "Future you is watching 👀",
        "Small steps → big results 📈",
        "Discipline beats motivation 💪",
        "You said you'd do it. Do it.",
        "No one regrets learning 📚",
        "This is your moment ⚡",
        "Every day counts 📆",
        "You’re closer than you think 🔥",
        "Focus now, flex later 😎",
        "Hard work compounds 💡",
        "Do it tired, do it anyway 🧠",
        "Pain of discipline < pain of regret",
        "Build today, shine tomorrow ✨",
        "Your goals need action 🎯",
        "1% better every day 📊",
        "You didn’t come this far to stop",
        "Let’s make today count 💥"
    ];

    const devilLines = [
        "Just 5 more reels 😈",
        "Tomorrow bro 😏",
        "You deserve a break (again) 🛋️",
        "One episode won’t hurt 🍿",
        "Start from Monday 😴",
        "You already worked hard… kinda 🤡",
        "Rest is productivity 😌",
        "Why stress yourself? 😂",
        "Sleep > success 😴",
        "It’s not that important anyway 🙃",
        "You’ll still succeed somehow 😏",
        "Chill today, panic later 😈",
        "Motivation is overrated 🤷",
        "You can catch up later… maybe 🐢",
        "Brain needs dopamine, not coding 🎮",
        "Skip today, double tomorrow (lol) 🤡",
        "Too tired to think, just scroll 📱",
        "Life is short, enjoy laziness 😌",
        "You’ve got time… right? ⏰",
        "Let’s procrastinate professionally 😈"
    ];


    return (
        <main className="min-h-screen bg-black text-white p-6">

            <h1 className="text-3xl font-bold text-center mb-8">
                Observer Pattern 🎭
            </h1>

            {/* Notify button */}
            <div className="flex justify-center mb-6">
                <button
                    onClick={notify}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500"
                >
                    🤔 Should I Learn?
                </button>
            </div>

            {/* Add buttons */}
            <div className="flex justify-center gap-4 mb-10">
                <button
                    onClick={() => addObserver("angel")}
                    className="px-4 py-2 rounded-lg bg-blue-500/20 border border-blue-400"
                >
                    ➕ Add Angels 😇
                </button>

                <button
                    onClick={() => addObserver("devil")}
                    className="px-4 py-2 rounded-lg bg-red-500/20 border border-red-400"
                >
                    ➕ Add Devils 😈
                </button>
            </div>

            {/* Observers */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                <AnimatePresence>
                    {observers.map((observer) => (
                        <CharacterCard
                            key={observer.id}
                            observer={observer}
                            onRemove={removeObserver}
                        />
                    ))}
                </AnimatePresence>
            </div>
        </main>
    );
}