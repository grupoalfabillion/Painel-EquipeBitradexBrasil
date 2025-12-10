import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const VideoPlayer: React.FC = () => {
  const { t } = useLanguage();
  // 30 Minutes in seconds = 1800. For demo, we start at 10 seconds remaining so you can see the effect.
  // In production, change initialTime to 1800.
  const INITIAL_TIME = 10; 
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      setIsUnlocked(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-4xl mx-auto">
       <div className="text-center mb-8">
         <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-white dark:to-gray-400 mb-4 transition-colors">
           {t.video.title}
         </h1>
         <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto transition-colors">
           {t.video.subtitle} 
           <span className="text-cyan-600 dark:text-cyan-400 font-semibold"> {t.video.warning}</span>
         </p>
       </div>

       <div className="relative aspect-video bg-black border-2 border-gray-200 dark:border-gray-800 rounded-2xl dark:shadow-glow shadow-xl overflow-hidden mb-8 group transition-all">
         {/* Fake Video Player UI */}
         <div className="absolute inset-0 flex items-center justify-center bg-gray-900/50">
             <div className="w-20 h-20 bg-cyan-500/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-cyan-500/50 animate-pulse">
                <svg className="w-10 h-10 text-cyan-400 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
             </div>
         </div>
         <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-800">
           <div className="h-full bg-cyan-500 w-1/3"></div>
         </div>
         <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded animate-pulse">
           {t.video.live}
         </div>
       </div>

       <div className="flex flex-col items-center">
         {!isUnlocked ? (
           <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 w-full max-w-lg shadow-sm dark:shadow-none transition-colors">
             <p className="text-gray-500 dark:text-gray-400 text-sm mb-2 uppercase tracking-widest">{t.video.unlocksIn}</p>
             <div className="text-4xl font-mono font-bold text-cyan-600 dark:text-cyan-400 tabular-nums">
               {formatTime(timeLeft)}
             </div>
             <p className="text-xs text-gray-500 dark:text-gray-600 mt-2 italic">{t.video.wait}</p>
           </div>
         ) : (
           <div className="w-full max-w-lg animate-bounce">
             <button 
               className="w-full py-4 px-8 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white dark:text-black font-extrabold text-xl rounded-xl shadow-xl dark:shadow-glow-strong transform transition-all hover:scale-105"
               onClick={() => alert("Redirecting to Offer Page...")}
             >
               {t.video.cta}
             </button>
             <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-4">
               {t.video.spots}
             </p>
           </div>
         )}
       </div>
    </div>
  );
};