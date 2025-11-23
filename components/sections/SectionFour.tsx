"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { colors } from "@/lib/constants";

// Animation Variants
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

export function SectionFour() {
  return (
    <section className="relative w-full py-20 lg:py-28 overflow-hidden flex flex-col justify-center min-h-[80vh]">
      
      {/* 1. Background Image */}
      <div className="absolute inset-0 z-0">
        {/* Dark overlay to ensure white text is readable */}
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/bg_image1.png" 
          alt="Background Section 4"
          fill
          className="object-cover"
        />
      </div>

      <div className="container relative z-20 mx-auto px-4 md:px-8 lg:px-16 h-full flex flex-col">
        
        {/* 2. LOGO (Top Left) */}
        {/* We put this in a wrapper to ensure it stays top-left regardless of the centered content below */}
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

        {/* Main Centered Content */}
        {/* Added margin-top to clear the logo space on smaller screens if needed */}
        <motion.div 
          className="flex flex-col items-center text-center mt-16 lg:mt-12 max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          
          {/* 3. Heading */}
          <motion.h2 
            variants={itemVariants}
            className="font-heading font-bold text-white text-3xl md:text-4xl lg:text-[42px] leading-tight tracking-[-0.02em] mb-8"
          >
            Lorem ipsum dolor sit amet consectetur. Quis <br className="hidden lg:block" />
            adipiscing purus egestas aliquam viverra mi.
          </motion.h2>

          {/* 4. Paragraph 1 */}
          <motion.p 
            variants={itemVariants}
            className="font-sans text-white/90 text-base md:text-lg leading-relaxed mb-8 max-w-4xl"
          >
            Lorem ipsum dolor sit amet consectetur. Mattis justo euismod volutpat vestibulum <br className="hidden lg:block" />
            nisi at ac risus amet. Mi accumsan sagittis justo pellentesque id sed. Id tellus id <br className="hidden lg:block" />
            luctus id. At quis nunc libero urna arcu vulputate sed ut. Nisl porta massa diam <br className="hidden lg:block" />
            condimentum nulla quam.
          </motion.p>

          {/* 5. Paragraph 2 */}
          <motion.p 
            variants={itemVariants}
            className="font-sans text-white/90 text-base md:text-lg leading-relaxed mb-12 max-w-4xl"
          >
            Lorem ipsum dolor sit amet consectetur. Volutpat in dictum nec condimentum <br className="hidden lg:block" />
            ultrices non. Ornare semper in tincidunt pellentesque cras mauris in vitae. At viverra <br className="hidden lg:block" />
            quis eu malesuada vel et porttitor. Nulla luctus quam lacus lacus non at. Tincidunt <br className="hidden lg:block" />
            morbi feugiat a pulvinar euismod natoque nulla ligula. Tincidunt cursus vitae leo.
          </motion.p>

          {/* 6. Button */}
          <motion.div variants={itemVariants}>
            <Button
              className="bg-white hover:bg-gray-100 text-[#1959AC] font-sans font-bold text-base h-14 px-10 rounded-md transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Lorem Ipsum
              <ArrowRight className="ml-2 h-5 w-5 text-[#1959AC]" />
            </Button>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}