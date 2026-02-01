import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';
import { ELIGIBILITY_ITEMS } from '../constants';
import { Info } from 'lucide-react';

const Eligibility: React.FC = () => {
  return (
    <Section>
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">متطلبات الأهلية</h2>
        <p className="text-slate-600 text-lg max-w-2xl mx-auto">
          لا يشترط مؤهل أكاديمي محدد أو سنوات خبرة معينة، ولكن يُنصح بالعمل أو الارتباط بالمجالات التالية:
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {ELIGIBILITY_ITEMS.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-slate-100 shadow-lg hover:shadow-xl hover:border-medical-200 transition-all duration-300 group"
          >
            <div className="w-16 h-16 bg-medical-50 text-medical-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-medical-600 group-hover:text-white transition-colors duration-300">
              <item.icon size={32} />
            </div>
            <h3 className="font-bold text-slate-700 text-center">{item.label}</h3>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-10 flex items-center justify-center gap-3 text-slate-500 bg-slate-50 py-3 px-6 rounded-full w-fit mx-auto border border-slate-200"
      >
        <Info size={20} />
        <span className="text-sm font-medium">الشهادة متاحة لجميع التخصصات الصحية والإدارية ذات العلاقة</span>
      </motion.div>
    </Section>
  );
};

export default Eligibility;