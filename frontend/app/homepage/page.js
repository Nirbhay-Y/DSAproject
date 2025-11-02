"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaCheckCircle, FaChevronDown, FaChevronUp, FaCircle } from "react-icons/fa";

const topics = [
  {
    name: "Arrays & Strings",
    subtopics: ["Basics", "Sorting", "Searching", "Sliding Window", "Two Pointers"]
  },
  {
    name: "Recursion & Backtracking",
    subtopics: ["Factorial & Fibonacci", "Permutations", "N-Queens", "Sudoku Solver"]
  },
  {
    name: "Stack & Queue",
    subtopics: ["Implementation", "Next Greater Element", "Monotonic Stack", "LRU Cache"]
  },
  {
    name: "Linked List",
    subtopics: ["Singly", "Doubly", "Reversal", "Cycle Detection"]
  },
  {
    name: "Trees & BST",
    subtopics: ["Traversals", "Height & Diameter", "Lowest Common Ancestor", "Balancing"]
  },
  {
    name: "Graphs",
    subtopics: ["BFS & DFS", "Topological Sort", "Dijkstra", "Union-Find"]
  },
  {
    name: "Dynamic Programming",
    subtopics: ["Fibonacci", "Knapsack", "LCS", "Matrix DP", "Tabulation & Memoization"]
  },
  {
    name: "Greedy Algorithms",
    subtopics: ["Activity Selection", "Huffman Coding", "Minimum Spanning Tree"]
  }
];

export default function Home() {
  const [progress, setProgress] = useState({});
  const [expanded, setExpanded] = useState({});

  // Load progress from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("dsa-progress")) || {};
    setProgress(saved);
  }, []);

  // Save progress whenever it changes
  useEffect(() => {
    localStorage.setItem("dsa-progress", JSON.stringify(progress));
  }, [progress]);

  const toggleComplete = (topic) => {
    setProgress((prev) => ({ ...prev, [topic]: !prev[topic] }));
  };

  const toggleExpand = (topic) => {
    setExpanded((prev) => ({ ...prev, [topic]: !prev[topic] }));
  };

  // Progress bar percentage
  const totalTopics = topics.length;
  const completedTopics = Object.values(progress).filter(Boolean).length;
  const percentage = Math.round((completedTopics / totalTopics) * 100);

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-800 via-black to-gray-900 text-white flex flex-col items-center p-6 pt-38">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-3xl relative"
      >
        {/* Background glow */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl rounded-full"></div>

        <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          Crack DSA. Crack Your Dreams 🚀
        </h1>

        {/* Animated subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-lg text-gray-300 mb-6"
        >
          Consistency is the key to mastering <span className="text-blue-400 font-semibold">Data Structures & Algorithms</span>.
          Let’s take it step by step.
        </motion.p>

        <div className="flex justify-center gap-4">
          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href="#roadmap"
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg shadow-lg hover:shadow-blue-500/30 transition"
          >
            Start Learning
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href="/questionspages"
            className="px-6 py-3 bg-gray-800 border border-gray-600 rounded-lg hover:bg-gray-700 transition"
          >
            Explore Questions
          </motion.a>
        </div>
      </motion.section>

      {/* What is DSA */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-5xl mt-24 text-center"
      >
        <h2 className="text-3xl font-semibold mb-6">What is DSA?</h2>
        <p className="text-gray-300 text-lg max-w-3xl mx-auto mb-10">
          DSA is the backbone of programming interviews.
          It teaches you how to <span className="text-purple-400 font-semibold">organize data efficiently </span>
          and <span className="text-blue-400 font-semibold">solve problems smartly</span>.
        </p>

        {/* Quick Fact Cards */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-24 max-w-5xl w-full"
        >
          <h2 className="text-3xl font-semibold text-center mb-8">Why Learn DSA?</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: "💡", title: "Why Learn?", desc: "Build logic & problem-solving mindset." },
              { icon: "⚡", title: "Where Used?", desc: "Interviews, CP, and real-world apps." },
              { icon: "🚀", title: "Career Impact", desc: "Boosts chances in FAANG & top tech jobs." }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ rotate: 2, scale: 1.05 }}
                className="p-6 bg-gradient-to-br from-purple-600/20 to-blue-600/20 
                   rounded-xl shadow-lg border border-white/10 text-center"
              >
                {/* Icon */}
                <div className="text-4xl mb-3">{item.icon}</div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-2 text-purple-400">{item.title}</h3>
                <p className="text-gray-300">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

      </motion.section>


      {/* First Steps */}
      <motion.section
        id="steps"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-24 max-w-5xl w-full"
      >
        <h2 className="text-3xl font-semibold text-center mb-8">First Steps in DSA</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            {  title: "Pick a Language", desc: "C++ / Java / Python", tip: "Pick one language and stick with it throughout DSA practice." },
            {  title: "Understand Basics", desc: "Arrays, Strings", tip: "Revise fundamentals like loops, functions, and complexity." },
            {  title: "Solve Daily", desc: "Easy → Medium → Hard", tip: "Start with easy problems on LeetCode, then scale up." },
          ].map((step, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="relative p-6 bg-white/5 rounded-xl shadow-md text-center border border-white/10 group"
            >
              {/* Step number badge */}
              <div className="absolute -top-3 -left-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-md">
                Step {i + 1}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-2 text-blue-400">{step.title}</h3>
              <p className="text-gray-300">{step.desc}</p>

            </motion.div>
          ))}
        </div>
      </motion.section>


      {/* Roadmap */}
      <motion.section
        id="roadmap"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="mt-24 max-w-4xl w-full"
      >
        <h2 className="text-3xl font-semibold text-center mb-8">DSA Roadmap</h2>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="w-full bg-gray-700 rounded-full h-4">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-4 rounded-full"
            ></motion.div>
          </div>
          <p className="text-right text-sm text-gray-300 mt-1">{percentage}% Completed</p>
        </div>

        <ul className="space-y-4">
          {topics.map((topic, i) => (
            <motion.li
              key={i}
              whileHover={{ x: 10 }}
              className="bg-white/5 p-4 rounded-lg border border-white/10 hover:border-blue-500 transition"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  {progress[topic.name] ? (
                    <FaCheckCircle className="text-green-400" />
                  ) : (
                    <FaCircle className="text-gray-500" />
                  )}
                  <span className="font-medium">{i + 1}. {topic.name}</span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleComplete(topic.name)}
                    className="text-sm bg-blue-600 px-3 py-1 rounded-lg hover:bg-blue-700 transition"
                  >
                    {progress[topic.name] ? "Undo" : "Done"}
                  </button>
                  <button onClick={() => toggleExpand(topic.name)}>
                    {expanded[topic.name] ? <FaChevronUp /> : <FaChevronDown />}
                  </button>
                </div>
              </div>

              {/* Expandable Subtopics */}
              {expanded[topic.name] && (
                <motion.ul
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="pl-8 mt-2 space-y-2 text-sm text-gray-300"
                >
                  {topic.subtopics.map((sub, j) => (
                    <li key={j} className="border-l-2 border-gray-500 pl-2">
                      ▸ {sub}
                    </li>
                  ))}
                </motion.ul>
              )}
            </motion.li>
          ))}
        </ul>
      </motion.section>

      {/* Important Algorithms */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-24 max-w-6xl w-full"
      >
        <h2 className="text-3xl font-semibold text-center mb-8">Important Algorithms</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              name: "Sorting (Merge/Quick)",
              desc: "Efficiently order data for searching & analysis.",
              link: "https://leetcode.com/tag/sorting/"
            },
            {
              name: "Binary Search",
              desc: "Fast search in sorted arrays in O(log n).",
              link: "https://leetcode.com/tag/binary-search/"
            },
            {
              name: "Two Pointers / Sliding Window",
              desc: "Great for subarray problems, optimal space/time.",
              link: "https://leetcode.com/tag/sliding-window/"
            },
            {
              name: "BFS / DFS",
              desc: "Graph traversal for paths, connectivity, trees.",
              link: "https://leetcode.com/tag/graph/"
            },
            {
              name: "Dijkstra / Bellman-Ford",
              desc: "Shortest path in weighted graphs.",
              link: "https://leetcode.com/tag/shortest-path/"
            },
            {
              name: "DP Patterns (Knapsack, LIS, LCS)",
              desc: "Dynamic programming for optimization problems.",
              link: "https://leetcode.com/tag/dynamic-programming/"
            },
          ].map((algo, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-5 bg-white/5 rounded-xl border border-white/10 hover:border-purple-500 transition text-center"
            >
              {/* Title */}
              <h3 className="text-lg font-semibold text-purple-400 mb-2">{algo.name}</h3>

              {/* Description */}
              <p className="text-sm text-gray-300 mb-3">{algo.desc}</p>

              {/* Progress Checkbox */}
              <label className="flex items-center justify-center gap-3 cursor-pointer select-none group">
  <input 
    type="checkbox" 
    className="w-4 h-4 accent-purple-500 rounded-md transition-all duration-300 group-hover:scale-110"
  />
  <span className="text-sm font-medium text-gray-500 transition-colors duration-300 group-hover:text-purple-500">
    Mark as Done
  </span>
</label>

              {/* Practice Link */}
              <a
                href={algo.link}
                target="_blank"
                className="mt-3 inline-block text-blue-400 text-sm hover:underline"
              >
                Practice Problems →
              </a>
            </motion.div>
          ))}
        </div>
      </motion.section>
      {/* Motivational Quote */} <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} viewport={{ once: true }} className="mt-24 text-center max-w-3xl" > <p className="text-2xl font-semibold text-blue-300 italic"> “Every expert was once a beginner. Keep solving, keep growing.” </p> </motion.section> {/* Final CTA */} <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="mt-24 text-center mb-16" > <h2 className="text-3xl font-semibold mb-6">Ready to Start Your Journey?</h2> <div className="flex justify-center gap-4"> <a href="#roadmap" className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg shadow-md hover:scale-105 transition"> View Roadmap </a> <a href="/questionspages" className="px-6 py-3 bg-gray-800 border border-gray-600 rounded-lg hover:bg-gray-700 transition"> Solve Problems </a> </div> </motion.section>
    </main>
  );
}
