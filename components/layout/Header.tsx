"use client";

import * as React from "react";
import { ChevronDown, Menu, X } from "lucide-react"; // Added Menu, X icons
import { motion, AnimatePresence } from "framer-motion";
import { colors } from "@/lib/constants";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

// Reusable Nav Item Component
const NavItem = ({ title, mobile = false }: { title: string, mobile?: boolean }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  // Mobile version is simpler (just text for now)
  if (mobile) {
    return (
        <div className="py-4 border-b border-gray-100 w-full">
             <button className="flex items-center justify-between w-full text-left font-sans font-semibold text-[#1959AC]">
                {title}
                <ChevronDown className="h-4 w-4" />
             </button>
        </div>
    )
  }

  // Desktop Hover Dropdown
  return (
    <div
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      className="relative"
    >
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <button
            style={{ color: colors.brand.blue.primary }}
            className="flex items-center gap-1 font-sans font-semibold hover:text-brand-blue-secondary transition-colors outline-none group py-2"
          >
            {title}
            <ChevronDown
              style={{ color: colors.brand.blue.primary }}
              className="h-4 w-4 transition-transform group-hover:rotate-180 duration-300"
            />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="center" className="w-48 mt-0 animate-in fade-in-0 zoom-in-95">
          <DropdownMenuItem className="cursor-pointer hover:bg-slate-100">Submenu Item 1</DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer hover:bg-slate-100">Submenu Item 2</DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer hover:bg-slate-100">Submenu Item 3</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <>
      <header className="absolute top-0 left-0 w-full z-50 py-4 md:py-6 px-4 md:px-8 lg:px-16 flex justify-between items-center bg-transparent">
        
        {/* LOGO */}
        <div className="bg-gray-300 px-4 py-2 md:px-6 md:py-3 flex items-center justify-center z-50">
          <span className="text-black font-bold uppercase tracking-wider text-sm md:text-base">Logo</span>
        </div>

        {/* Desktop Navbar */}
        <nav className="hidden md:flex items-center gap-8">
          <NavItem title="Lorem Ipsum" />
          <NavItem title="Lorem Ipsum" />
          <NavItem title="Lorem Ipsum" />
        </nav>

        {/* Desktop Sign In */}
        <motion.div className="hidden md:block" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
  
                className="bg-white text-black font-sans font-semibold hover:bg-gray-100 transition-all duration-300 px-6"
           >
                Sign in
            </Button>
        </motion.div>

        {/* Mobile Menu Toggle */}
        <button 
            className="md:hidden p-2 text-[#1959AC] z-50 bg-white/80 backdrop-blur-sm rounded-md"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
            {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden flex flex-col gap-4 overflow-y-auto"
            >
                <NavItem title="Lorem Ipsum" mobile />
                <NavItem title="Lorem Ipsum" mobile />
                <NavItem title="Lorem Ipsum" mobile />
                
                <div className="mt-4">
                    <Button className="w-full bg-[#1959AC] text-white hover:bg-[#0546D2]">
                        Sign in
                    </Button>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}