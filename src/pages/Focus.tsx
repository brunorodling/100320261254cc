import React, { useState, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Play, Pause, RotateCcw, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { translations } from '@/i18n/translations';

const Focus: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<10 | 25 | 45>(25);
  const { completeSession, language } = useAppStore();
  const [completed, setCompleted] = useState(false);
  const t = translations[language];

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      setCompleted(true);
      completeSession('focus', mode);
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft, completeSession]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode * 60);
    setCompleted(false);
  };

  const changeMode = (newMode: 10 | 25 | 45) => {
    setMode(newMode);
    setTimeLeft(newMode * 60);
    setIsActive(false);
    setCompleted(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((mode * 60 - timeLeft) / (mode * 60)) * 100;

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-8 pb-20">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">{t.focusTitle}</h1>
        <p className="text-muted-foreground">{t.focusSubtitle}</p>
      </div>

      {/* Timer Display */}
      <div className="relative w-64 h-64 flex items-center justify-center">
        {/* Progress Ring */}
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#E5E7EB"
            strokeWidth="4"
          />
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#4F46E5"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="283"
            strokeDashoffset={283 - (283 * progress) / 100}
            initial={{ strokeDashoffset: 283 }}
            animate={{ strokeDashoffset: 283 - (283 * progress) / 100 }}
            transition={{ duration: 1, ease: "linear" }}
          />
        </svg>
        
        <div className="z-10 text-center">
          <div className="text-5xl font-mono font-bold text-foreground tracking-tighter">
            {formatTime(timeLeft)}
          </div>
          <p className="text-sm text-muted-foreground mt-2 font-medium uppercase tracking-widest">
            {isActive ? t.focusing : t.paused}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-4">
        <Button
          variant={mode === 10 ? 'primary' : 'outline'}
          onClick={() => changeMode(10)}
          className="rounded-full"
        >
          10 min
        </Button>
        <Button
          variant={mode === 25 ? 'primary' : 'outline'}
          onClick={() => changeMode(25)}
          className="rounded-full"
        >
          25 min
        </Button>
        <Button
          variant={mode === 45 ? 'primary' : 'outline'}
          onClick={() => changeMode(45)}
          className="rounded-full"
        >
          45 min
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <Button
          size="lg"
          className="w-32 rounded-full shadow-xl bg-indigo-600 hover:bg-indigo-700 text-white"
          onClick={toggleTimer}
        >
          {isActive ? <Pause className="mr-2" /> : <Play className="mr-2" />}
          {isActive ? t.pause : t.start}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={resetTimer}
          className="rounded-full hover:bg-indigo-50"
        >
          <RotateCcw className="text-indigo-600" />
        </Button>
      </div>

      {/* Completion Message */}
      <AnimatePresence>
        {completed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-24 bg-green-100 text-green-800 px-6 py-4 rounded-2xl shadow-lg flex items-center gap-3"
          >
            <CheckCircle className="text-green-600" />
            <div>
              <p className="font-bold">{t.sessionCompleted}</p>
              <p className="text-sm">{t.earnedXp}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Focus;
