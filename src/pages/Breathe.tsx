import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Play, Pause, X } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { translations } from '@/i18n/translations';

const Breathe: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes default
  const { completeSession, language } = useAppStore();
  const t = translations[language];

  // Breathing cycle: 4s inhale, 4s hold, 4s exhale (Box breathing simplified)
  // Or 4-7-8: 4s inhale, 7s hold, 8s exhale.
  // Let's do 4-4-4 for simplicity and visual symmetry first.
  
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      completeSession('breathe', 5);
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft, completeSession]);

  useEffect(() => {
    if (!isActive) return;

    const cycleDuration = 12000; // 4+4+4 = 12s
    
    const breatheCycle = () => {
      setPhase('inhale');
      setTimeout(() => {
        if (isActive) setPhase('hold');
        setTimeout(() => {
          if (isActive) setPhase('exhale');
        }, 4000);
      }, 4000);
    };

    breatheCycle();
    const cycleInterval = setInterval(breatheCycle, 12000);

    return () => clearInterval(cycleInterval);
  }, [isActive]);

  const toggleSession = () => setIsActive(!isActive);
  const resetSession = () => {
    setIsActive(false);
    setTimeLeft(300);
    setPhase('inhale');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[80vh] relative overflow-hidden">
      {/* Background Ambient Circle */}
      <motion.div
        animate={{
          scale: phase === 'inhale' ? 1.5 : phase === 'hold' ? 1.5 : 1,
          opacity: phase === 'inhale' ? 0.3 : 0.1,
        }}
        transition={{ duration: 4, ease: "easeInOut" }}
        className="absolute inset-0 bg-blue-200 rounded-full blur-3xl -z-10"
      />

      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-blue-900 mb-2">{t.breatheTitle}</h2>
        <p className="text-blue-600/80">{t.breatheSubtitle}</p>
      </div>

      {/* Breathing Circle */}
      <div className="relative w-64 h-64 flex items-center justify-center mb-12">
        <motion.div
          animate={{
            scale: phase === 'inhale' ? 1.2 : phase === 'hold' ? 1.2 : 0.8,
            backgroundColor: phase === 'inhale' ? '#E0F2FE' : '#DBEAFE', // blue-100 to blue-200
            borderColor: phase === 'inhale' ? '#7DD3FC' : '#60A5FA', // sky-300 to blue-400
          }}
          transition={{ duration: 4, ease: "easeInOut" }}
          className="w-48 h-48 rounded-full border-4 flex items-center justify-center shadow-lg relative z-10"
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-2xl font-medium text-blue-800"
          >
            {!isActive ? t.ready : (
              phase === 'inhale' ? t.inhale : phase === 'hold' ? t.hold : t.exhale
            )}
          </motion.div>
        </motion.div>
        
        {/* Outer Ripple */}
        <motion.div
           animate={{
            scale: phase === 'inhale' ? 1.5 : 1,
            opacity: phase === 'inhale' ? 0 : 0.5,
          }}
          transition={{ duration: 4, ease: "easeOut", repeat: isActive ? Infinity : 0 }}
          className="absolute w-48 h-48 rounded-full border border-blue-300"
        />
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-6 w-full max-w-xs">
        <div className="text-4xl font-mono font-light text-blue-900">
          {formatTime(timeLeft)}
        </div>
        
        <div className="flex items-center gap-4">
          <Button
            variant={isActive ? "secondary" : "primary"}
            size="lg"
            onClick={toggleSession}
            className="w-32 rounded-full shadow-lg"
          >
            {isActive ? <Pause className="mr-2" /> : <Play className="mr-2" />}
            {isActive ? t.pause : t.start}
          </Button>
          
          {(isActive || timeLeft < 300) && (
            <Button variant="ghost" size="icon" onClick={resetSession} className="rounded-full">
              <X />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Breathe;
