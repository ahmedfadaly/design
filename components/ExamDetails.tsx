import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';
import { EXAM_DETAILS } from '../constants';
import { Clock, HelpCircle, CheckSquare, FileQuestion } from 'lucide-react';

const ExamDetails: React.FC = () => {
  return (
    <Section>
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">تفاصيل الاختبار</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={Clock} 
          label="المدة الزمنية" 
          value={EXAM_DETAILS.duration} 
          color="blue"
          delay={0}
        />
        <StatCard 
          icon={HelpCircle} 
          label="إجمالي الأسئلة" 
          value={EXAM_DETAILS.questions} 
          color="indigo"
          delay={0.1}
        />
        <StatCard 
          icon={CheckSquare} 
          label="أسئلة مُقيّمة" 
          value={EXAM_DETAILS.scored} 
          color="green"
          delay={0.2}
        />
        <StatCard 
          icon={FileQuestion} 
          label="أسئلة تجريبية" 
          value={EXAM_DETAILS.pretest} 
          color="gray"
          delay={0.3}
        />
      </div>
    </Section>
  );
};

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string;
  color: 'blue' | 'indigo' | 'green' | 'gray';
  delay: number;
}

const StatCard: React.FC<StatCardProps> = ({ icon: Icon, label, value, color, delay }) => {
  const colorStyles = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
    green: "bg-emerald-50 text-emerald-600 border-emerald-100",
    gray: "bg-slate-50 text-slate-600 border-slate-200",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`rounded-3xl p-8 flex flex-col items-center justify-center border-2 ${colorStyles[color]} relative overflow-hidden`}
    >
        {/* Background decorative icon opacity */}
        <Icon className="absolute -bottom-4 -right-4 w-32 h-32 opacity-10 transform rotate-12" />
        
        <Icon size={40} className="mb-4 relative z-10" />
        <h3 className="text-3xl font-bold mb-2 relative z-10">{value}</h3>
        <p className="font-medium opacity-80 relative z-10">{label}</p>
    </motion.div>
  );
};

export default ExamDetails;