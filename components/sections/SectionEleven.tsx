"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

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

export function SectionEleven() {
  return (
    <section className="w-full pt-16 lg:pt-24 bg-white overflow-visible flex flex-col">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 mb-16 lg:mb-24">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
          
          {/* LEFT COLUMN: Image (Overlapping Top) */}
          <motion.div 
            className="w-full lg:w-1/2 relative z-10"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative w-full h-[400px] lg:h-[600px] rounded-xl overflow-hidden shadow-2xl lg:-mt-24 border-4 border-white">
              <Image
                src="/jungle.png"
                alt="Feature Highlight"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Content */}
          <motion.div 
            className="w-full lg:w-1/2 flex flex-col pt-8 lg:pt-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Subheading */}
            <motion.span 
              variants={itemVariants}
              className="font-sans font-semibold text-[#1959AC] text-lg tracking-wide mb-3 block"
            >
              Lorem Ipsum
            </motion.span>

            {/* Heading */}
            <motion.h2 
              variants={itemVariants}
              className="font-heading font-bold text-[#222222] text-3xl lg:text-[42px] leading-tight tracking-[-0.02em] mb-6"
            >
              <span className="text-[#1959AC]">Lorem</span> ipsum dolor sit <br className="hidden lg:block" />
              amet consectetur. Enim <br className="hidden lg:block" />
              donec.
            </motion.h2>

            {/* Paragraph */}
            <motion.p 
              variants={itemVariants}
              className="font-sans text-[#222222]/80 text-base lg:text-lg leading-relaxed mb-10"
            >
              Lorem ipsum dolor sit amet consectetur. Vel pellentesque odio enim <br className="hidden lg:block" />
              amet non.
            </motion.p>

            {/* 2-column subsection */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6 mb-10 w-full max-w-md"
            >
              {/* Column 1 */}
              <div className="flex flex-col gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={`col1-${i}`} className="flex items-center">
                    <span className="font-sans text-[#222222] font-medium">Lorem Ipsum</span>
                  </div>
                ))}
              </div>

              {/* Column 2 */}
              <div className="flex flex-col gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={`col2-${i}`} className="flex items-center">
                    <span className="font-sans text-[#222222] font-medium">Lorem Ipsum</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Button */}
            <motion.div variants={itemVariants}>
              <Button className="bg-[#1959AC] hover:bg-[#0546D2] text-white font-sans font-bold h-12 px-8 rounded-md flex items-center gap-2 transition-all duration-300">
                Lorem Ipsum
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>

          </motion.div>
        </div>
      </div>

      {/* Added Bottom Gradient Bar */}
      <div className="w-full h-3 bg-gradient-to-r from-blue-600 via-green-500 to-purple-600 mt-auto"></div>
    </section>
  );
}