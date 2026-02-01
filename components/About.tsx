import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';
import { ABOUT_CONTENT } from '../constants';

const About: React.FC = () => {
  return (
    <Section id="start" background="gray">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-medical-100 flex flex-col md:flex-row items-center gap-8 text-center md:text-right relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-2 h-full bg-medical-500"></div>
          
          <div className="bg-medical-50 p-6 rounded-2xl flex-shrink-0">
            <ABOUT_CONTENT.icon size={48} className="text-medical-600" />
          </div>
          
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">{ABOUT_CONTENT.title}</h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              {ABOUT_CONTENT.description}
            </p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default About;