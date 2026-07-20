import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-white/10 relative z-10 bg-darkBg/80 backdrop-blur-md">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-gray-400 text-sm text-center leading-relaxed"
        >
          &copy; {currentYear} Saurav Sharma. <br className="block md:hidden" /> All rights reserved.
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-sm text-gray-300 text-center leading-relaxed"
        >
          <span className="flex items-center justify-center gap-2 mb-1 md:mb-0 md:inline-flex">
            Designed & Developed <Heart size={14} className="text-neonPurple fill-neonPurple animate-pulse inline" />
          </span>
          <span className="md:ml-2">by</span>
          <a 
            href="https://www.linkedin.com/in/saurav-sharma-77a649302" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="font-semibold text-neonBlue hover:text-neonBlue hover:underline hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.8)] transition-all cursor-pointer ml-1"
          >
            Saurav Sharma
          </a>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
