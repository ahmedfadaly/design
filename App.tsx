import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Eligibility from './components/Eligibility';
import JourneyTimeline from './components/JourneyTimeline';
import ExamDetails from './components/ExamDetails';
import Results from './components/Results';
import Renewal from './components/Renewal';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans" dir="rtl">
      <main>
        <Hero />
        <About />
        <Eligibility />
        <JourneyTimeline />
        <ExamDetails />
        <Results />
        <Renewal />
        <Footer />
      </main>
    </div>
  );
}

export default App;