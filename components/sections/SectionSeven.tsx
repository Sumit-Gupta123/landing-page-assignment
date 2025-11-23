"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function SectionSeven() {
  return (
    <section className="relative w-full py-24 lg:py-32 overflow-hidden flex flex-col justify-center min-h-[70vh]">
      
      {/* 1. Background Image Wrapper */}
      {/* ✅ ADDED: bg-gray-900 acts as a placeholder color while image loads */}
      <div className="absolute inset-0 z-0 bg-gray-900">
        
        <Image
          src="/bg_image2.png" 
          alt="Background Section 7"
          fill
          // ✅ CRITICAL: priority={true} forces the browser to download this immediately
          priority={true} 
          // ✅ ADDED: quality={80} reduces file size by ~40% with no visible difference
          quality={75}
          className="object-cover opacity-90" // Slight opacity to blend with bg color
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 z-10" />
      </div>

      <div className="container relative z-20 mx-auto px-4 md:px-8 lg:px-16 h-full flex flex-col">
        
        {/* 2. LOGO */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="absolute top-0 left-4 md:left-8 lg:left-16"
        >
          <div className="bg-gray-300 px-6 py-3 inline-flex items-center justify-center">
             <span className="text-black font-bold uppercase tracking-wider">Logo</span>
          </div>
        </motion.div>

        {/* 3. Heading */}
        <motion.div 
          className="flex flex-col items-center text-center mt-20 max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 
            variants={itemVariants}
            className="font-heading font-bold text-white text-3xl md:text-4xl lg:text-[56px] leading-tight tracking-[-0.02em]"
          >
            dolor sit amet consectetur. Quis <br className="hidden md:block" />
            adipiscing purus egestas aliquam viverra <br className="hidden md:block" />
            mi. dolor sit amet consectetur. Quis <br className="hidden md:block" />
            adipiscing
          </motion.h2>
        </motion.div>

      </div>
    </section>
  );
}