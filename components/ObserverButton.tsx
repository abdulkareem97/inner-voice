// components/ObserverButton.tsx
"use client";

export default function ObserverButton({
  notify,
}: {
  notify: () => void;
}) {
  return (
    <button
      onClick={notify}
      className="px-8 py-4 rounded-xl text-lg font-semibold
      bg-gradient-to-r from-purple-500 to-pink-500
      hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30
      transition-all duration-300"
    >
      🤔 Should I Learn Today?
    </button>
  );
}