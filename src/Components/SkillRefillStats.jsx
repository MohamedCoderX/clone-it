// SkillRefillStats.jsx
import React from "react";

const stats = [
  { value: "10000+", label: "Master Classes", color: "text-red-600" },
  { value: "400+",   label: "Active Recruiters", color: "text-emerald-500" },
  { value: "4000+",  label: "Winning Careers", color: "text-amber-500" },
];

export default function SkillRefillStats() {
  return (
    <section className="w-full py-12 bg-white">
      <div className="text-center mb-10">
        <span className="px-4 py-1 text-sm font-medium bg-indigo-900 text-white rounded-full">
          A growing network of go-getters
        </span>

        <h2 className="mt-4 text-2xl md:text-4xl font-semibold text-gray-800">
          This is SkillRefill for you!
        </h2>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
        {stats.map((item, idx) => (
          <div
            key={idx}
            className="border border-gray-200 rounded-xl shadow-sm py-3 text-center bg-white"
            role="region"
            aria-label={item.label}
          >
            <p className={`text-5xl md:text-6xl font-bold ${item.color}`}>
              {item.value}
            </p>
            <p className="mt-3 text-gray-700 font-medium text-lg">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
