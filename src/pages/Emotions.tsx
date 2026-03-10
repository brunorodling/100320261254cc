import React, { useState } from 'react';
import { useAppStore, MoodType } from '@/store/useAppStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { MOOD_EMOJIS, MOOD_COLORS, formatDate } from '@/lib/utils';
import { motion } from 'framer-motion';
import { translations } from '@/i18n/translations';

const Emotions: React.FC = () => {
  const { addMood, moodHistory, language } = useAppStore();
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [note, setNote] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const t = translations[language];

  const MOOD_LABELS: Record<MoodType, string> = {
    happy: t.happy,
    calm: t.calm,
    anxious: t.anxious,
    sad: t.sad,
    angry: t.angry,
  };

  const handleSave = () => {
    if (selectedMood) {
      addMood(selectedMood, note);
      setIsSaved(true);
      setTimeout(() => {
        setIsSaved(false);
        setSelectedMood(null);
        setNote('');
      }, 2000);
    }
  };

  return (
    <div className="space-y-6 pb-24">
      <header>
        <h1 className="text-3xl font-bold text-foreground mb-2">{t.emotionsTitle}</h1>
        <p className="text-muted-foreground">{t.emotionsSubtitle}</p>
      </header>

      {/* Mood Selector */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4 text-center">{t.howAreYouNow}</h2>
        <div className="grid grid-cols-5 gap-2">
          {(Object.keys(MOOD_EMOJIS) as MoodType[]).map((mood) => (
            <motion.button
              key={mood}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedMood(mood)}
              className={`flex flex-col items-center gap-2 p-2 rounded-xl transition-all ${
                selectedMood === mood 
                  ? 'bg-primary/10 ring-2 ring-primary scale-110' 
                  : 'hover:bg-muted'
              }`}
            >
              <span className="text-3xl">{MOOD_EMOJIS[mood]}</span>
              <span className="text-[10px] font-medium text-muted-foreground">{MOOD_LABELS[mood]}</span>
            </motion.button>
          ))}
        </div>

        {selectedMood && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-6 space-y-4"
          >
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-1 block">
                {t.whatHappened}
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full p-3 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary focus:outline-none resize-none h-24"
                placeholder={t.writeThoughts}
              />
            </div>
            <Button 
              className="w-full" 
              onClick={handleSave}
              disabled={isSaved}
            >
              {isSaved ? t.saved : t.saveEmotion}
            </Button>
          </motion.div>
        )}
      </Card>

      {/* History */}
      <section>
        <h2 className="text-lg font-semibold mb-4">{t.recentHistory}</h2>
        <div className="space-y-3">
          {moodHistory.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">{t.noRecords}</p>
          ) : (
            moodHistory.slice(0, 10).map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`p-4 rounded-2xl border ${MOOD_COLORS[entry.mood]} bg-opacity-50 flex gap-4 items-start`}
              >
                <div className="text-2xl bg-white/50 p-2 rounded-full h-10 w-10 flex items-center justify-center">
                  {MOOD_EMOJIS[entry.mood]}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold capitalize">{MOOD_LABELS[entry.mood]}</h3>
                    <span className="text-xs opacity-70">{formatDate(entry.timestamp, language)}</span>
                  </div>
                  {entry.note && (
                    <p className="text-sm mt-1 opacity-90 line-clamp-2">{entry.note}</p>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Emotions;
