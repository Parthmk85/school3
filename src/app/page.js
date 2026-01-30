"use client";

import Link from "next/link";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Sparkles, MonitorSmartphone } from "lucide-react";

export default function Home() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  return (
    <div className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center bg-[#0a0a0a50]">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-black opacity-60 z-[-1]" />
      
      {/* Ambient Particles (Simplified with CSS for now) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse delay-1000" />
      </div>

      <motion.h1 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-16 z-10 text-center tracking-tight"
      >
        Choose Your World
      </motion.h1>

      <div className="flex flex-col md:flex-row gap-12 z-10" onMouseMove={handleMouseMove}>
        
        {/* Junior Button */}
        <Link href="/junior">
          <motion.div
            style={{ rotateX, rotateY }}
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 50px rgba(236, 72, 153, 0.5)" }}
            className="group relative w-80 h-96 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 cursor-pointer flex flex-col items-center justify-center text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-orange-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="mb-8 p-6 bg-gradient-to-br from-pink-400 to-orange-400 rounded-full shadow-lg"
            >
              <Sparkles size={48} className="text-white" />
            </motion.div>

            <h2 className="text-2xl font-bold text-white mb-2">Grade 1 to 5</h2>
            <p className="text-pink-200">The Learning World</p>
            <span className="mt-8 px-6 py-2 bg-white/20 rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0">
              Enter Magic Book
            </span>
          </motion.div>
        </Link>

        {/* Senior Button */}
        <Link href="/senior">
          <motion.div
            style={{ rotateX, rotateY }}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.4 }}
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 50px rgba(56, 189, 248, 0.5)" }}
            className="group relative w-80 h-96 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 cursor-pointer flex flex-col items-center justify-center text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
              className="mb-8 p-6 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl shadow-lg"
            >
              <MonitorSmartphone size={48} className="text-white" />
            </motion.div>

            <h2 className="text-2xl font-bold text-white mb-2">Grade 6 to 10</h2>
            <p className="text-cyan-200">The Tech World</p>
            <span className="mt-8 px-6 py-2 bg-white/10 border border-cyan-500/50 rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0">
              Boot System
            </span>
          </motion.div>
        </Link>

      </div>
    </div>
  );
}
