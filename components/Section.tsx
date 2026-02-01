import React, { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  background?: 'white' | 'gray';
}

const Section: React.FC<SectionProps> = ({ children, id, className = '', background = 'white' }) => {
  const bgClass = background === 'white' ? 'bg-white' : 'bg-slate-50';
  
  return (
    <section id={id} className={`py-20 md:py-28 ${bgClass} ${className}`}>
      <div className="container mx-auto px-4">
        {children}
      </div>
    </section>
  );
};

export default Section;