
import React, { useEffect, useState } from 'react';
import { LOGO_LINES } from '../constants';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFade(true), 2500);
    const finishTimer = setTimeout(() => onFinish(), 3000);
    return () => {
      clearTimeout(timer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <div className={`fixed inset-0 bg-royalBlue flex flex-col items-center justify-center transition-opacity duration-500 ${fade ? 'opacity-0' : 'opacity-100'}`}>
      <div className="relative">
        <h1 className="text-deepOrange text-6xl font-black italic tracking-tighter mb-4 transform -skew-x-12">
          MY FAVORITE
        </h1>
        {LOGO_LINES}
      </div>
      <div className="mt-12 text-deepOrange/60 animate-pulse uppercase tracking-widest text-xs font-bold">
        Initializing AI Lifestyle Concierge
      </div>
    </div>
  );
};

export default SplashScreen;
