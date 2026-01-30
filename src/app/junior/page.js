"use client";

import BookFrame from "@/components/BookFrame";
import { motion } from "framer-motion";

export default function JuniorPage() {
  return (
    <BookFrame>
      <div className="flex flex-col items-center min-h-full p-8 md:p-16 text-[#4a3b2a]">
        
        {/* Header Section */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 2.5 }}
             className="text-5xl md:text-7xl font-serif text-[#8d2a2a] mb-6 drop-shadow-sm"
           >
             The Magic Forest
           </motion.h2>
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 2.8 }}
             className="w-24 h-1 bg-[#8d2a2a] mx-auto rounded-full mb-8"
           />
           <motion.p 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 3 }}
             className="text-xl md:text-2xl font-serif italic leading-relaxed"
           >
             "Where numbers dance and letters sing..."
           </motion.p>
        </div>

        {/* Content Grid (Left and Right Page illusion) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full max-w-6xl">
            
            {/* Left Page Content */}
            <div className="space-y-8">
                <section className="bg-white/40 p-6 rounded-2xl border border-[#d7ccc8] hover:bg-white/60 transition-colors cursor-pointer group">
                   <div className="flex items-center gap-4 mb-3">
                       <div className="w-12 h-12 bg-orange-400 rounded-full flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform">1</div>
                       <h3 className="text-2xl font-bold text-[#5d4037]">Mathematics Kingdom</h3>
                   </div>
                   <p className="text-lg leading-relaxed">
                       Join the numbers in their castle! Learn addition, subtraction, and shaped with the Royal Family of Digits.
                   </p>
                </section>

                <section className="bg-white/40 p-6 rounded-2xl border border-[#d7ccc8] hover:bg-white/60 transition-colors cursor-pointer group">
                   <div className="flex items-center gap-4 mb-3">
                       <div className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform">2</div>
                       <h3 className="text-2xl font-bold text-[#5d4037]">Science Lab</h3>
                   </div>
                   <p className="text-lg leading-relaxed">
                       Mix potions, grow plants, and watch the stars! The world is full of wonders waiting for you.
                   </p>
                </section>
            </div>

            {/* Right Page Content */}
            <div className="space-y-8">
                 <div className="relative aspect-video bg-[#f0e6d2] rounded-xl overflow-hidden shadow-inner border-4 border-white/50">
                     <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1000&auto=format&fit=crop" alt="School Illustration" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500" />
                     <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#5d4037]/80 to-transparent text-white">
                         <span className="font-serif italic">The Enchanted Classroom</span>
                     </div>
                 </div>

                 <section className="bg-white/40 p-6 rounded-2xl border border-[#d7ccc8] hover:bg-white/60 transition-colors cursor-pointer group">
                   <div className="flex items-center gap-4 mb-3">
                       <div className="w-12 h-12 bg-green-400 rounded-full flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform">3</div>
                       <h3 className="text-2xl font-bold text-[#5d4037]">Arts & Colors</h3>
                   </div>
                   <p className="text-lg leading-relaxed">
                       Paint your dreams! Use the magic brush to create new worlds and colorful friends.
                   </p>
                </section>
            </div>

        </div>
        
        <div className="mt-16 text-center opacity-60">
            <p className="font-serif">Page 1 of 12</p>
        </div>

      </div>
    </BookFrame>
  );
}
