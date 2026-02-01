import React from 'react';
import Section from './Section';
import { Check, X } from 'lucide-react';

const Results: React.FC = () => {
  return (
    <Section background="gray">
       <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">ماذا بعد الاختبار؟</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Pass */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-lg border-t-8 border-emerald-500 flex flex-col">
          <div className="bg-emerald-50 p-6 flex items-center justify-center gap-3">
             <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                <Check size={24} strokeWidth={3} />
             </div>
             <h3 className="text-2xl font-bold text-emerald-800">في حالة النجاح</h3>
          </div>
          <div className="p-8 flex-1">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Check className="text-emerald-500 mt-1 flex-shrink-0" />
                <span className="text-slate-700">إصدار شهادة CPHQ المعتمدة دولياً.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="text-emerald-500 mt-1 flex-shrink-0" />
                <span className="text-slate-700">الحصول على رقم اعتماد مهني خاص بك.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="text-emerald-500 mt-1 flex-shrink-0" />
                <span className="text-slate-700">حق استخدام اللقب (CPHQ) بجانب اسمك وتوقيعك الرسمي.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Fail */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-lg border-t-8 border-orange-400 flex flex-col">
          <div className="bg-orange-50 p-6 flex items-center justify-center gap-3">
             <div className="w-10 h-10 rounded-full bg-orange-400 text-white flex items-center justify-center">
                <X size={24} strokeWidth={3} />
             </div>
             <h3 className="text-2xl font-bold text-orange-800">في حالة عدم الاجتياز</h3>
          </div>
          <div className="p-8 flex-1">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 mt-2 rounded-full bg-orange-400 flex-shrink-0" />
                <span className="text-slate-700">الحصول على تقرير أداء تفصيلي يوضح نقاط القوة والضعف.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 mt-2 rounded-full bg-orange-400 flex-shrink-0" />
                <span className="text-slate-700">إمكانية إعادة التقديم للاختبار.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 mt-2 rounded-full bg-orange-400 flex-shrink-0" />
                <span className="text-slate-700">يجب سداد رسوم الاختبار مرة أخرى للمحاولة التالية.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Results;