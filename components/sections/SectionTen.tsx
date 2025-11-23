"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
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

export function SectionTen() {
  return (
    <section className="w-full py-16 lg:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        
        {/* THE MASTER GRID */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >

          {/* --- COLUMN 1 (Text + Image 3) --- */}
          <div className="flex flex-col gap-6 lg:row-span-3">
            <motion.span variants={itemVariants} className="text-gray-500 font-bold tracking-widest text-sm uppercase">
              NO LIMITS
            </motion.span>

            <motion.h2 variants={itemVariants} className="font-heading font-bold text-[#222222] text-3xl lg:text-[42px] leading-tight tracking-[-0.02em] uppercase">
              Lorem ipsum dolor sit <br /> amet
            </motion.h2>

            <motion.p variants={itemVariants} className="font-sans text-[#222222]/80 text-base leading-relaxed">
              Lorem ipsum dolor sit amet consectetur. Nisl faucibus <br className="hidden lg:block" />
              vitae porttitor pharetra tempor quis arcu. Ipsum <br className="hidden lg:block" />
              nullam.
            </motion.p>

            <motion.div variants={itemVariants} className="pt-2">
              <Button className="bg-[#1959AC] hover:bg-[#0546D2] text-white rounded-full px-6 gap-2">
                Lorem Ipsum
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>

            <div className="flex-grow hidden lg:block"></div>

            {/* Image 3 (Bottom Left) */}
            <motion.div variants={itemVariants} className="relative w-full h-[350px] rounded-xl overflow-hidden mt-auto">
              <Image src="/Image3.png" alt="Image 3" fill className="object-cover" />
            </motion.div>
          </div>


          {/* --- COLUMN 2 (Image 1 + Image 2) --- */}
          <div className="flex flex-col gap-6 lg:row-span-3">
            {/* Image 1 */}
            <motion.div variants={itemVariants} className="relative w-[85%] ml-auto h-[350px] rounded-xl overflow-hidden lg:mt-16">
              <Image src="/Image1.png" alt="Image 1" fill className="object-cover" />
            </motion.div>

            <div className="flex-grow hidden lg:block"></div>

            {/* Image 2 (Bottom) */}
            <motion.div variants={itemVariants} className="relative w-full h-[200px] rounded-xl overflow-hidden mt-auto">
              <Image src="/Image2.png" alt="Image 2" fill className="object-cover" />
            </motion.div>
          </div>


          {/* --- COLUMN 3 AREA --- */}
          <div className="flex flex-col gap-6">
            {/* Image 4 */}
            <motion.div variants={itemVariants} className="relative w-full rounded-xl overflow-hidden">
               {/* ✅ UPDATED: Height increased to 280px (extended towards top) */}
               <div className="h-[280px] relative w-full">
                  <Image src="/Image4.png" alt="Image 4" fill className="object-cover" />
               </div>
            </motion.div>
          </div>


          {/* --- COLUMN 4 AREA --- */}
          <div className="flex flex-col gap-6">
            {/* Image 5 */}
            <motion.div variants={itemVariants} className="relative w-full h-[280px] rounded-xl overflow-hidden">
              <Image src="/Image5.png" alt="Image 5" fill className="object-cover" />
            </motion.div>
          </div>


          {/* --- SPANNING ROW (Image 6) --- */}
          <motion.div 
            variants={itemVariants} 
            // ✅ UPDATED: Removed negative margin (-mt). Now sits naturally below 4 & 5 without underlap.
            className="col-span-1 md:col-span-2 relative w-full h-[250px] rounded-xl overflow-hidden lg:col-start-3 lg:col-end-5" 
          >
            <Image src="/Image6.png" alt="Image 6" fill className="object-cover" />
          </motion.div>


          {/* --- BOTTOM ROW RIGHT (Image 7 + Image 8) --- */}
          {/* Image 7 */}
          <motion.div 
            variants={itemVariants} 
            className="relative w-full h-[200px] rounded-xl overflow-hidden lg:col-start-3 mt-auto"
          >
            <Image src="/Image7.png" alt="Image 7" fill className="object-cover" />
          </motion.div>

          {/* Image 8 */}
          <motion.div 
            variants={itemVariants} 
            className="relative w-full h-[200px] rounded-xl overflow-hidden lg:col-start-4 mt-auto"
          >
            <Image src="/Image8.png" alt="Image 8" fill className="object-cover" />
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}