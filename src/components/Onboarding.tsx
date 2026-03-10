import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/Button';
import { translations } from '@/i18n/translations';
import { Sparkles } from 'lucide-react';

export const Onboarding: React.FC = () => {
  const { setName, completeOnboarding, language } = useAppStore();
  const [inputValue, setInputValue] = useState('');
  const t = translations[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setName(inputValue.trim());
      completeOnboarding();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-card p-8 rounded-3xl shadow-xl border border-border"
      >
        <div className="flex justify-center mb-6">
          <div className="bg-primary/10 p-4 rounded-full">
            <Sparkles className="w-12 h-12 text-primary" />
          </div>
        </div>
        
        <h1 className="text-3xl font-bold text-center mb-2 text-foreground">
          {language === 'pt' ? 'Bem-vindo(a) ao Código Calma' : language === 'en' ? 'Welcome to Código Calma' : 'Bienvenido(a) a Código Calma'}
        </h1>
        
        <p className="text-center text-muted-foreground mb-8">
          {language === 'pt' ? 'Como gostaria de ser chamado(a)?' : language === 'en' ? 'How would you like to be called?' : '¿Cómo te gustaría que te llamen?'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t.name}
              className="w-full px-4 py-4 rounded-2xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-lg text-center"
              autoFocus
            />
          </div>
          
          <Button 
            type="submit" 
            className="w-full h-14 text-lg rounded-2xl"
            disabled={!inputValue.trim()}
          >
            {language === 'pt' ? 'Começar Jornada' : language === 'en' ? 'Start Journey' : 'Comenzar Viaje'}
          </Button>
        </form>
      </motion.div>
    </div>
  );
};
