import React from 'react';
import Section from './Section';
import { RotateCw, BookOpen, Receipt } from 'lucide-react';
import { RENEWAL_CONTENT } from '../constants';

const Renewal: React.FC = () => {
  return (
    <Section>
      <div className="bg-gradient-to-br from-medical-900 to-medical-700 rounded-[2.5rem] p-8 md:p-16 text-white text-center relative overflow-hidden shadow-2xl">
         {/* Decorative Rings */}
         <div className="absolute -top-24 -left-24 w-64 h-64 border-8 border-white/10 rounded-full"></div>
         <div className="absolute -bottom-24 -right-24 w-80 h-80 border-8 border-white/10 rounded-full"></div>

         <div className="relative z-10 max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-1 rounded-full text-medical-100 mb-6 border border-white/20">
                <RotateCw size={18} />
                <span className="text-sm font-semibold">تجديد الشهادة</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-12">الحفاظ على اعتمادك المهني</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
                    <h3 className="text-4xl font-bold text-medical-300 mb-2">{RENEWAL_CONTENT.hours}</h3>
                    <p className="text-lg">تعليم مستمر (CE)</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-white/10 flex flex-col items-center">
                    <BookOpen size={40} className="mb-3 text-medical-300" />
                    <p className="text-lg">{RENEWAL_CONTENT.desc}</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-white/10 flex flex-col items-center">
                    <Receipt size={40} className="mb-3 text-medical-300" />
                    <p className="text-lg">تجديد كل سنتين + الرسوم</p>
                </div>
            </div>
         </div>
      </div>
    </Section>
  );
};

export default Renewal;