import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Award } from 'lucide-react';
import { HERO_CONTENT } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-medical-600 to-medical-800 text-white overflow-hidden">
      {/* Background Pattern - Subtle Geometric */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white/10 backdrop-blur-md p-4 rounded-full mb-8 shadow-2xl border border-white/20"
        >
          <Award size={64} className="text-white" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold mb-6 leading-tight max-w-4xl"
        >
          {HERO_CONTENT.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-2xl text-medical-100 max-w-2xl mb-10 leading-relaxed font-light"
        >
          {HERO_CONTENT.subtitle}
        </motion.p>

        <motion.a
          href="#start"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white text-medical-700 hover:bg-medical-50 px-10 py-4 rounded-full text-xl font-bold shadow-lg transition-colors duration-300 flex items-center gap-2"
        >
          {HERO_CONTENT.cta}
          <ArrowDown size={20} />
        </motion.a>
      </div>

      {/* Decorative floating shapes */}
      <motion.div 
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
        className="absolute top-20 right-20 w-32 h-32 bg-medical-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
      />
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 7 }}
        className="absolute bottom-20 left-20 w-48 h-48 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
      />
    </section>
  );
};

export default Hero;