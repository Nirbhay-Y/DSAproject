'use client';
import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed left-1/2 transform -translate-x-1/2 z-50 backdrop-blur-lg transition-all duration-500 ease-in-out mt-3
        ${isScrolled
          ? "w-[93%] py-4 bg-white/15 shadow-md rounded-4xl scale-98"
          : "w-[95%] py-5 bg-white/10 rounded-2xl"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center transition-all duration-500">
        {/* Logo */}
        <div
          className={`font-bold tracking-wide cursor-pointer transition-all duration-500 ${
            isScrolled ? "text-xl text-blue-300" : "text-2xl text-white"
          }`}
        >
          MyLogo
        </div>

        {/* Menu Items */}
        <ul className="flex space-x-8 font-medium">
          <li className="group cursor-pointer relative text-white transition-all duration-300 hover:text-blue-400">
            <Link href="/homepage">Home</Link>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </li>

          <li className="group cursor-pointer relative text-white transition-all duration-300 hover:text-blue-400">
            <Link href="/about">About Us</Link>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </li>

          <li className="group cursor-pointer relative text-white transition-all duration-300 hover:text-blue-400">
            <Link href="/contact">Contact</Link>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </li>

          <li className="group cursor-pointer relative text-white transition-all duration-300 hover:text-blue-400">
            <Link href="/questionspages">Resource</Link>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </li>
        </ul>
      </div>
    </nav>
  );
}
