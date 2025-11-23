"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

// Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function SectionThirteen() {
  return (
    <section className="w-full py-16 lg:py-24 bg-white overflow-hidden relative">
      {/* Background Pattern (Subtle plus signs) */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#1959AC 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
      </div>

      <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* LEFT COLUMN: Content & Tabs */}
          <motion.div 
            className="w-full lg:w-1/2 flex flex-col items-start text-left"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* 1. Heading */}
            <motion.h2 
              variants={itemVariants}
              className="font-heading font-bold text-[#222222] text-3xl lg:text-[42px] leading-tight tracking-[-0.02em] mb-8"
            >
              LOREM IPSUM DOLOR SIT AMET
            </motion.h2>

            {/* 2. Tab Bar */}
            <motion.div 
              variants={itemVariants}
              className="flex w-full max-w-md border border-gray-200 rounded-lg overflow-hidden mb-8"
            >
              {/* Research Tab (Active) */}
              <button className="flex-1 py-3 px-4 text-center font-sans font-semibold text-[#1959AC] bg-gray-100 border-r border-gray-200 focus:outline-none">
                Research
              </button>
              {/* Plan Tab */}
              <button className="flex-1 py-3 px-4 text-center font-sans font-semibold text-[#222222]/70 hover:bg-gray-50 border-r border-gray-200 focus:outline-none transition-colors">
                Plan
              </button>
              {/* Design Tab */}
              <button className="flex-1 py-3 px-4 text-center font-sans font-semibold text-[#222222]/70 hover:bg-gray-50 focus:outline-none transition-colors">
                Design
              </button>
            </motion.div>

            {/* 3. Paragraph */}
            <motion.p 
              variants={itemVariants}
              className="font-sans text-[#222222]/80 text-base lg:text-lg leading-relaxed mb-8 max-w-lg"
            >
              Egestas fringilla aliquam leo, habitasse arcu varius lorem elit. Neque pellentesque donec et tellus ac varius tortor, bibendum. Nulla felis ac turpis at amet. Purus malesuada placerat arcu at enim elit in accumsan.
            </motion.p>

            {/* 4. Link */}
            <motion.div variants={itemVariants}>
              <Link href="#" className="inline-flex items-center gap-2 text-[#1959AC] font-sans font-semibold hover:underline group">
                Check tools
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: Image */}
          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/Section13-Image.png" 
                alt="Collaboration"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}