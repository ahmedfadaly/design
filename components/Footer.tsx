import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4 text-center">
        
        <div className="max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-6">استثمر في مستقبلك المهني</h2>
            <p className="text-slate-400 text-lg mb-8">
                انضم لآلاف المتخصصين حول العالم واحصل على اعتماد CPHQ العالمي المعترف به في جودة الرعاية الصحية.
            </p>
            <button className="bg-medical-500 hover:bg-medical-400 text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg shadow-medical-500/30 transition-all duration-300 transform hover:-translate-y-1">
                سجّل الآن
            </button>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
            <p>© {new Date().getFullYear()} دليل رحلة CPHQ. جميع الحقوق محفوظة.</p>
            <p className="mt-2 md:mt-0">تصميم إنفوجرافيك تعليمي غير رسمي للأغراض التوضيحية</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;