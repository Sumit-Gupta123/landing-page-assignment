"use client";

import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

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

export function SectionSeventeen() {
  return (
    <section className="w-full py-20 lg:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        
        <motion.div 
          className="flex flex-col items-center text-center max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* 1. LOGO */}
          <motion.div 
            variants={itemVariants}
            className="mb-8"
          >
            <div className="bg-gray-300 px-8 py-3 inline-flex items-center justify-center">
              <span className="text-black font-bold uppercase tracking-wider text-lg">LOGO</span>
            </div>
          </motion.div>

          {/* 2. Heading */}
          <motion.h2 
            variants={itemVariants}
            className="font-heading font-bold text-[#222222] text-3xl md:text-4xl lg:text-[42px] leading-tight tracking-[-0.02em] mb-6"
          >
            Lorem ipsum dolor sit amet <br className="hidden md:block" />
            consectetur. Dui.
          </motion.h2>

          {/* 3. Paragraph */}
          <motion.p 
            variants={itemVariants}
            className="font-sans text-[#222222]/80 text-base lg:text-lg leading-relaxed mb-10"
          >
            Lorem ipsum dolor sit amet consectetur. Nisl faucibus <br className="hidden md:block" />
            vitae porttitor pharetra tempor quis arcu. Ipsum nullam.
          </motion.p>

          {/* 4. Button */}
          <motion.div variants={itemVariants}>
            <Button 
              className="bg-[#1959AC] hover:bg-[#0546D2] text-white font-sans font-bold h-14 px-10 rounded-md flex items-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Lorem Ipsum
              <ArrowRight className="h-5 w-5" />
            </Button>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}