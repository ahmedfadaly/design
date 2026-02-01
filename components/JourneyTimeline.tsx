import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';
import { TIMELINE_STEPS } from '../constants';

const JourneyTimeline: React.FC = () => {
  return (
    <Section background="gray">
      <div className="text-center mb-16">
        <span className="text-medical-600 font-bold tracking-wider uppercase text-sm bg-medical-100 px-4 py-1 rounded-full">
          المسار المهني
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mt-4 mb-6">رحلة CPHQ خطوة بخطوة</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          دليلك المرئي لكل مرحلة من مراحل الحصول على الشهادة
        </p>
      </div>

      <div className="max-w-3xl mx-auto relative">
        {/* Vertical Line */}
        <div className="absolute right-8 md:right-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-medical-200 via-medical-400 to-medical-200 rounded-full transform translate-x-1/2"></div>

        {TIMELINE_STEPS.map((step, index) => {
            const isEven = index % 2 === 0;
            return (
            <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-center mb-12 last:mb-0 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
            >
                {/* Spacer for desktop alignment */}
                <div className="hidden md:block w-1/2" />

                {/* Timeline Point */}
                <div className="absolute right-8 md:right-1/2 transform translate-x-1/2 z-10">
                    <div className="w-10 h-10 bg-medical-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white font-bold text-sm">
                        {step.id}
                    </div>
                </div>

                {/* Content Card */}
                <div className={`w-[calc(100%-5rem)] md:w-[calc(50%-3rem)] mr-20 md:mr-0 ${
                    isEven ? 'md:mr-12' : 'md:ml-12'
                }`}>
                    <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 hover:shadow-lg transition-shadow duration-300 relative">
                        {/* Little Arrow pointing to center */}
                        <div className={`hidden md:block absolute top-1/2 transform -translate-y-1/2 w-4 h-4 bg-white rotate-45 border-slate-100 ${
                            isEven ? '-right-2 border-r border-t' : '-left-2 border-l border-b'
                        }`}></div>
                        
                        <div className="flex items-center gap-4 mb-3">
                            <div className="p-2 bg-medical-50 text-medical-600 rounded-lg">
                                <step.icon size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-800">{step.title}</h3>
                        </div>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            {step.description}
                        </p>
                    </div>
                </div>
            </motion.div>
            )
        })}
      </div>
    </Section>
  );
};

export default JourneyTimeline;