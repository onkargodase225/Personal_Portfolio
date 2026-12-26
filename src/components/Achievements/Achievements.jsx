import React from "react";

const achievements = [
  {
    value: "5th Place",
    title: "DevClash Hackathon 2025",
    detail: "Placed among 120+ teams with CodeMaster.",
  },
  {
    value: "3rd Place",
    title: "PBL Competition",
    detail: "Recognized for a second-year software project.",
  },
  {
    value: "1,000+",
    title: "DSA Problems",
    detail: "Solved across LeetCode and GeeksforGeeks.",
  },
];

const Achievements = () => (
  <section
    aria-label="Selected achievements"
    className="px-[6vw] sm:px-[7vw] lg:px-[16vw] py-8 font-sans"
  >
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-3">
      {achievements.map((achievement) => (
        <article
          key={achievement.title}
          className="min-w-0 rounded-2xl border border-white/15 bg-gray-900/80 p-5 text-center shadow-[0_0_20px_1px_rgba(130,69,236,0.16)]"
        >
          <p className="text-2xl font-bold text-[#a78bfa]">{achievement.value}</p>
          <h2 className="mt-1 text-sm font-semibold text-white">{achievement.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-400">{achievement.detail}</p>
        </article>
      ))}
    </div>
  </section>
);

export default Achievements;
