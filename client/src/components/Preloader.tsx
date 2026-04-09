'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isLoaded = false;
    let timerDone = false;

    const checkDone = () => {
        if (isLoaded && timerDone) {
            setLoading(false);
        }
    };

    const handleLoad = () => {
        isLoaded = true;
        checkDone();
    };

    if (document.readyState === 'complete') {
        isLoaded = true;
    } else {
        window.addEventListener('load', handleLoad);
    }

    // A slightly longer artificial delay to let the animation play out beautifully
    const timer = setTimeout(() => {
        timerDone = true;
        checkDone();
    }, 1800);

    return () => {
        window.removeEventListener('load', handleLoad);
        clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          // Slide the entire screen UP like a curtain instead of just fading
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} // smooth cubic bezier (agency style)
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-midnight_text dark:bg-dark"
        >
            
          <div className="relative overflow-hidden flex flex-col items-center">
             {/* Text Reveal Animation */}
             <motion.h1 
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="text-white text-sm md:text-lg font-medium tracking-[0.4em] uppercase"
             >
                 Gerakan <span className="font-black text-primary">Pramuka</span>
             </motion.h1>

             {/* Minimalist Progress Line */}
             <motion.div 
                 initial={{ scaleX: 0, opacity: 0 }}
                 animate={{ scaleX: 1, opacity: 1 }}
                 transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
                 className="mt-6 w-48 h-[1px] bg-primary origin-left"
             />
          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
