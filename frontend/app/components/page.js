"use client";
import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function ProgressTracker({ total, completed, easy, medium, hard }) {
  const percentage = Math.round((completed / total) * 100);

  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 text-white p-6 rounded-2xl flex items-center gap-8 shadow-lg hover:shadow-yellow-500/20 transition-shadow duration-300">
      
      {/* Total Progress */}
      <div className="flex items-center gap-4">
        <div style={{ width: 70, height: 70 }}>
          <CircularProgressbar
            value={percentage}
            text={`${percentage}%`}
            styles={buildStyles({
              textColor: "#fff",
              pathColor: "url(#gradient)",
              trailColor: "#333",
              textSize: "20px",
            })}
          />
          {/* Gradient for progress ring */}
          <svg style={{ height: 0 }}>
            <defs>
              <linearGradient id="gradient" gradientTransform="rotate(90)">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#facc15" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div>
          <p className="text-gray-400 text-sm">Total Progress</p>
          <p className="text-xl font-bold">{completed} / {total}</p>
        </div>
      </div>

      {/* Easy */}
      <div className="flex flex-col w-40">
        <p className="text-gray-400 text-sm">Easy</p>
        <p className="font-semibold">{easy} / 131 completed</p>
        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
          <div className="h-2 rounded-full transition-all duration-500"
            style={{
              width: `${(easy / 131) * 100}%`,
              background: "linear-gradient(to right, #22c55e, #86efac)"
            }}>
          </div>
        </div>
      </div>

      <div className="flex flex-col w-40">
        <p className="text-gray-400 text-sm">Medium</p>
        <p className="font-semibold">{medium} / 187 completed</p>
        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
          <div className="h-2 rounded-full transition-all duration-500"
            style={{
              width: `${(medium / 187) * 100}%`,
              background: "linear-gradient(to right, #f59e0b, #fbbf24)"
            }}>
          </div>
        </div>
      </div>

      <div className="flex flex-col w-40">
        <p className="text-gray-400 text-sm">Hard</p>
        <p className="font-semibold">{hard} / 136 completed</p>
        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
          <div className="h-2 rounded-full transition-all duration-500"
            style={{
              width: `${(hard / 136) * 100}%`,
              background: "linear-gradient(to right, #ef4444, #f87171)"
            }}>
          </div>
        </div>
      </div>
    </div>
  );
}
