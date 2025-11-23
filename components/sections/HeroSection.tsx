"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { HeroNewsletterForm } from "@/components/forms/HeroNewsletterForm";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function HeroSection() {
  return (
    <section className="relative w-full min-h-screen bg-white overflow-hidden flex flex-col">
      <Header />

      {/* Main Content Container */}
      <div className="container relative z-10 mx-auto px-4 md:px-8 lg:px-16 flex-grow flex flex-col justify-center pt-28 pb-10 lg:pt-32 lg:pb-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
          
          {/* Left Column: Content & Form */}
          {/* Added w-full and lg:w-1/2 to handle switching width */}
          <motion.div 
              className="w-full lg:w-1/2 flex flex-col z-20"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
          >
            <motion.h1 
              variants={itemVariants}
              // Responsive Text Sizes: 4xl on mobile, 5xl on tablet, 42px on desktop (as requested)
              className="font-heading font-bold text-brand-text text-4xl sm:text-5xl lg:text-[42px] leading-tight tracking-[-0.02em] mb-4 lg:mb-6"
            >
              Lorem ipsum dolor <br /> sit amet
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="font-sans font-semibold text-brand-text/80 text-base sm:text-lg lg:text-[24px] leading-relaxed tracking-[-0.02em] max-w-xl mb-8 lg:mb-10"
            >
              Lorem ipsum dolor sit amet consectetur. Enim netus cras congue quis
              elit sociis. Sed mi rhoncus id habitant. In urna tellus nisi platea
              morbi libero imperdiet neque. Justo suspendisse tristique posuere
              quis eget viverra. Nunc euismod ultrices etiam nulla habitasse.
            </motion.p>

            <motion.div variants={itemVariants} className="w-full">
              <HeroNewsletterForm />
            </motion.div>
          </motion.div>

          {/* Desktop Spacer */}
          <div className="hidden lg:block w-1/2"></div>
        </div>
      </div>

      {/* ✅ RESPONSIVE IMAGE SECTION
         Mobile: Relative, at the bottom, slanted top.
         Desktop (lg): Absolute, full height right, slanted left.
      */}
      <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="
            relative w-full h-[400px] mt-auto z-0
            lg:absolute lg:top-0 lg:right-0 lg:h-full lg:w-[55%] lg:mt-0 lg:pointer-events-none
          "
      >
         {/* Clip Path Logic:
            Desktop (lg): polygon(50% 0%, ...) -> Narrow top-left, covers right side.
            Mobile (default): polygon(0 10%, ...) -> Slanted top edge, covers bottom area.
         */}
        <div className="relative w-full h-full 
            [clip-path:polygon(0_10%,_100%_0,_100%_100%,_0%_100%)]
            lg:[clip-path:polygon(50%_0%,_100%_0,_100%_100%,_0%_100%)]
            after:content-[''] after:absolute after:inset-0 after:bg-gradient-to-b after:from-transparent after:via-transparent after:to-white after:z-10"
          >
          <Image
            src="/hero-image.png" 
            alt="Hero Display Image"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
      </motion.div>
    </section>
  );
}