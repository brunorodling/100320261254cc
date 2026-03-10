import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BottomNavigation } from '@/components/layout/BottomNavigation';
import { PageTransition } from '@/components/layout/PageTransition';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/Button';
import { Zap, X, Wind, MessageCircle, Anchor } from 'lucide-react';
import { translations } from '@/i18n/translations';

// Screens
import Home from '@/pages/Home';
import Breathe from '@/pages/Breathe';
import Emotions from '@/pages/Emotions';
import Focus from '@/pages/Focus';
import Training from '@/pages/Training';
import { Onboarding } from '@/components/Onboarding';

import Profile from '@/pages/Profile';

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [isSOSOpen, setIsSOSOpen] = useState(false);
  const [activeSOSGuide, setActiveSOSGuide] = useState<'grounding' | 'phrase' | null>(null);
  const [randomPhrase, setRandomPhrase] = useState<string | null>(null);
  const { incrementStreak, language, hasCompletedOnboarding } = useAppStore();
  const t = translations[language];

  useEffect(() => {
    incrementStreak();
    // Enforce light mode
    document.documentElement.classList.remove('dark');
  }, [incrementStreak]);

  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    // Simulate a notification after 5 seconds
    const timer = setTimeout(() => {
      const messages = t.notifications;
      setNotification(messages[Math.floor(Math.random() * messages.length)]);
    }, 5000);

    return () => clearTimeout(timer);
  }, [t.notifications]);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  if (!hasCompletedOnboarding) {
    return <Onboarding />;
  }

  const renderScreen = () => {
    switch (currentTab) {
      case 'home':
        return <Home onNavigate={setCurrentTab} />;
      case 'breathe':
        return <Breathe />;
      case 'emotions':
        return <Emotions />;
      case 'focus':
        return <Focus />;
      case 'training':
        return <Training />;
      case 'profile':
        return <Profile />;
      default:
        return <Home onNavigate={setCurrentTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20 relative overflow-hidden">
      <AnimatePresence mode="wait">
        <PageTransition key={currentTab}>
          {renderScreen()}
        </PageTransition>
      </AnimatePresence>
      
      {/* Simulated Notification Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -50, x: '-50%' }}
            className="fixed top-4 left-1/2 z-50 bg-foreground/90 text-background px-4 py-3 rounded-2xl shadow-lg backdrop-blur-md text-sm font-medium flex items-center gap-2 whitespace-nowrap"
          >
            <MessageCircle size={16} className="text-primary" />
            {notification}
          </motion.div>
        )}
      </AnimatePresence>

      {/* SOS Button (Floating) */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsSOSOpen(true)}
        className="fixed bottom-20 right-4 z-40 bg-red-500 text-white p-4 rounded-full shadow-lg shadow-red-500/30 flex items-center justify-center"
        aria-label={t.sosTitle}
      >
        <Zap size={24} fill="currentColor" />
      </motion.button>

      {/* SOS Modal */}
      <AnimatePresence>
        {isSOSOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setIsSOSOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-background w-full max-w-sm rounded-3xl p-6 shadow-2xl border-2 border-red-100"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-red-600 flex items-center gap-2">
                  <Zap className="fill-red-600" /> {t.sosTitle}
                </h2>
                <Button variant="ghost" size="icon" onClick={() => setIsSOSOpen(false)} className="rounded-full">
                  <X />
                </Button>
              </div>
              
              <p className="text-muted-foreground mb-6">
                {t.sosDescription}
              </p>

              <div className="space-y-3">
                <Button 
                  className="w-full justify-start h-14 text-lg bg-blue-100 text-blue-700 hover:bg-blue-200 border-none"
                  onClick={() => {
                    setIsSOSOpen(false);
                    setCurrentTab('breathe');
                  }}
                >
                  <Wind className="mr-3" /> {t.guidedBreathing}
                </Button>
                
                <Button 
                  className="w-full justify-start h-14 text-lg bg-green-100 text-green-700 hover:bg-green-200 border-none"
                  onClick={() => {
                    setIsSOSOpen(false);
                    setActiveSOSGuide('grounding');
                  }}
                >
                  <Anchor className="mr-3" /> {t.grounding}
                </Button>

                <Button 
                  className="w-full justify-start h-14 text-lg bg-purple-100 text-purple-700 hover:bg-purple-200 border-none"
                  onClick={() => {
                    setIsSOSOpen(false);
                    setRandomPhrase(t.calmingPhrases[Math.floor(Math.random() * t.calmingPhrases.length)]);
                    setActiveSOSGuide('phrase');
                  }}
                >
                  <MessageCircle className="mr-3" /> {t.calmingPhrase}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SOS Guides */}
      <AnimatePresence>
        {activeSOSGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => {
              setActiveSOSGuide(null);
              setIsSOSOpen(false);
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-background w-full max-w-sm rounded-3xl p-6 shadow-2xl border border-border"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                  {activeSOSGuide === 'grounding' ? <Anchor className="text-green-600" /> : <MessageCircle className="text-purple-600" />}
                  {activeSOSGuide === 'grounding' ? t.groundingGuideTitle : t.calmingPhrase}
                </h2>
                <Button variant="ghost" size="icon" onClick={() => {
                  setActiveSOSGuide(null);
                  setIsSOSOpen(false);
                }} className="rounded-full">
                  <X />
                </Button>
              </div>
              
              <div className="text-lg text-foreground mb-6 whitespace-pre-wrap leading-relaxed">
                {activeSOSGuide === 'grounding' 
                  ? t.groundingGuideContent 
                  : randomPhrase}
              </div>

              <Button 
                className="w-full h-14 text-lg rounded-2xl"
                onClick={() => {
                  setActiveSOSGuide(null);
                  setIsSOSOpen(false);
                }}
              >
                {language === 'pt' ? 'Estou melhor' : language === 'en' ? 'I feel better' : 'Me siento mejor'}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <BottomNavigation currentTab={currentTab} onTabChange={setCurrentTab} />
    </div>
  );
}
