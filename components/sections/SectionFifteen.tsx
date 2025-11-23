"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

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

export function SectionFifteen() {
  return (
    <section className="w-full py-16 lg:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 flex flex-col items-center">
        
        {/* Top Content (Centered) */}
        <motion.div 
          className="text-center max-w-4xl mb-16 lg:mb-24"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* 1. Heading */}
          <motion.h2 
            variants={itemVariants}
            className="font-heading font-bold text-[#222222] text-3xl lg:text-[42px] leading-tight tracking-[-0.02em] mb-6"
          >
            Lorem ipsum dolor sit amet
          </motion.h2>

          {/* 2. Paragraph */}
          <motion.p 
            variants={itemVariants}
            className="font-sans text-[#222222]/80 text-base lg:text-lg leading-relaxed"
          >
            Aliquet sed nulla tincidunt pulvinar sed fames sit facilisis dictumst. Ornare faucibus quis velit <br className="hidden lg:block" />
            fringilla aliquam ultricies. Malesuada ut aliquam at ac est nisi, interdum etiam dignissim. <br className="hidden lg:block" />
            Sed ut vestibulum eget purus ornare. Risus elit et fringilla habitant ut facilisi.
          </motion.p>
        </motion.div>

        {/* Feature Section (Image + Overlapping Textbox) */}
        <div className="w-full flex flex-col lg:flex-row items-center justify-center mb-16 relative">
          
          {/* 3. Image (Left Side) */}
          <motion.div 
            className="w-full lg:w-[60%] relative z-0"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative w-full h-[400px] lg:h-[600px] rounded-xl overflow-hidden shadow-lg">
              <Image
                src="/people.png" 
                alt="Artist Feature"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* 4. Textbox (Right Side - Overlapping) */}
          <motion.div 
            className="w-full lg:w-[45%] z-10 mt-[-50px] lg:mt-0 lg:-ml-32" 
            // lg:-ml-32 creates the left overlap
            // mt-[-50px] creates overlap on mobile if stacked
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-white p-8 lg:p-12 rounded-xl shadow-2xl border border-gray-100 flex flex-col gap-4">
              
              {/* Heading (Grey) */}
              <h3 className="font-sans font-bold text-gray-500 text-lg uppercase tracking-wide">
                Artist & Investor
              </h3>

              {/* Paragraph */}
              <p className="font-sans text-[#222222]/80 text-base lg:text-lg leading-relaxed mb-4">
                Enim sagittis, sit porttitor morbi lobortis amet, libero adipiscing auctor. <br className="hidden lg:block" />
                Malesuada tristique libero, id netus tincidunt. Egestas ac arcu amet <br className="hidden lg:block" />
                nisl quis est ...
              </p>

              {/* Link */}
              <Link href="#" className="inline-flex items-center gap-2 text-[#1959AC] font-bold font-sans hover:text-[#0546D2] group">
                Read Full Story
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

        </div>

        {/* 5. Slider Cues (Bottom Center) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-8"
        >
          {/* Representing the slider cues as an image as requested */}
          <div className="relative w-24 h-8">
             <Image 
                src="/Slider Cues.png" 
                alt="Slider Cues" 
                fill 
                className="object-contain"
             />
          </div>
        </motion.div>

      </div>
    </section>
  );
}