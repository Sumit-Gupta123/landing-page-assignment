"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

// Data for the 4 Columns
const footerLinks = [
  {
    header: "Lorem Ipsum",
    links: ["Lorem Ipsum", "Lorem Ipsum", "Lorem Ipsum", "Lorem Ipsum"],
  },
  {
    header: "Lorem Ipsum",
    links: ["Lorem Ipsum", "Lorem Ipsum", "Lorem Ipsum", "Lorem Ipsum"],
  },
  {
    header: "Lorem Ipsum",
    links: ["Lorem Ipsum", "Lorem Ipsum", "Lorem Ipsum"],
  },
  {
    header: "Lorem Ipsum",
    links: ["Lorem Ipsum"],
  },
];

export function SectionEighteen() {
  return (
    // Background color approximated from screenshot (Dark Navy/Slate)
    <footer className="w-full bg-[#11161F] text-white pt-20 pb-24 lg:pt-24 lg:pb-32 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-16 lg:gap-20">
          
          {/* 1. LOGO Section (Left) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="shrink-0"
          >
            {/* Logo Box matching screenshot */}
            <div className="bg-[#D9D9D9] px-8 py-3 inline-flex items-center justify-center min-w-[140px]">
              <span className="text-black font-extrabold uppercase tracking-wide text-xl">LOGO</span>
            </div>
          </motion.div>

          {/* 2. Links Columns (Right) */}
          <motion.div 
            className="w-full grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 lg:gap-x-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {footerLinks.map((column, colIndex) => (
              <motion.div key={colIndex} variants={itemVariants} className="flex flex-col gap-6">
                {/* Column Header */}
                <h3 className="font-sans font-bold text-white text-base lg:text-lg">
                  {column.header}
                </h3>

                {/* Links List */}
                <ul className="flex flex-col gap-4">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        href="#" 
                        className="font-sans text-gray-300 hover:text-white text-sm lg:text-base transition-colors duration-200"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </footer>
  );
}