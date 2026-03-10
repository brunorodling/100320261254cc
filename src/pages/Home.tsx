import React, { useState, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Wind, Heart, Timer, Flame, Trophy, ChevronRight, BarChart2, Smile, CheckCircle, Target, ArrowRight } from 'lucide-react';
import { MoodChart } from '@/components/MoodChart';
import { ActivityChart } from '@/components/ActivityChart';
import { motion } from 'framer-motion';
import { translations } from '@/i18n/translations';

interface HomeProps {
  onNavigate: (tab: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const { name, streak, moodHistory, xp, level, completedLessons, sessionsHistory, dailyChallenge, generateDailyChallenge, language } = useAppStore();
  const [chartType, setChartType] = useState<'mood' | 'activity'>('mood');
  
  const t = translations[language];
  const lastMood = moodHistory[0];

  useEffect(() => {
    generateDailyChallenge();
  }, [generateDailyChallenge]);
  
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t.greeting.morning;
    if (hour < 18) return t.greeting.afternoon;
    return t.greeting.night;
  };

  const handleChallengeClick = () => {
    if (!dailyChallenge) return;
    
    switch (dailyChallenge.type) {
      case 'mood':
        onNavigate('emotions');
        break;
      case 'breathe':
        onNavigate('breathe');
        break;
      case 'focus':
        onNavigate('focus');
        break;
      case 'lesson':
        onNavigate('training');
        break;
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <p className="text-muted-foreground text-sm font-medium">{getGreeting()},</p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">{name}</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full text-sm font-bold shadow-sm border border-orange-200">
            <Flame size={16} className="fill-orange-500" />
            <span>{streak}</span>
          </div>
          <div className="flex items-center gap-1 bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-full text-sm font-bold shadow-sm border border-indigo-200">
            <Trophy size={16} className="fill-indigo-500" />
            <span>{t.level} {level}</span>
          </div>
        </div>
      </header>

      {/* Daily Challenge */}
      {dailyChallenge && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card 
            className={`border-l-4 shadow-sm relative overflow-hidden ${
              dailyChallenge.completed 
                ? 'border-l-green-500 bg-green-50/50' 
                : 'border-l-amber-500 bg-amber-50/50'
            }`}
          >
            <div className="flex items-center justify-between p-1">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-full ${dailyChallenge.completed ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>
                  {dailyChallenge.completed ? <CheckCircle size={20} /> : <Target size={20} />}
                </div>
                <div>
                  <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">{t.dailyChallenge}</h3>
                  <p className={`font-medium ${dailyChallenge.completed ? 'text-green-800 line-through opacity-70' : 'text-foreground'}`}>
                    {t.challengeDescriptions[dailyChallenge.type as keyof typeof t.challengeDescriptions] || dailyChallenge.description}
                  </p>
                </div>
              </div>
              
              {!dailyChallenge.completed && (
                <Button 
                  size="sm" 
                  variant="ghost" 
                  className="text-amber-600 hover:text-amber-700 hover:bg-amber-100"
                  onClick={handleChallengeClick}
                >
                  {t.go} <ArrowRight size={16} className="ml-1" />
                </Button>
              )}
            </div>
            
            {dailyChallenge.completed && (
              <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-green-100 to-transparent pointer-events-none" />
            )}
          </Card>
        </motion.div>
      )}

      {/* Quick Actions */}
      <section className="grid grid-cols-2 gap-4">
        <Card 
          className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-md transition-all cursor-pointer group"
          onClick={() => onNavigate('breathe')}
        >
          <div className="flex flex-col items-start gap-3">
            <div className="p-2 bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform">
              <Wind className="text-blue-500" size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-blue-900">{t.breathe}</h3>
              <p className="text-xs text-blue-700/80">{t.calmMind}</p>
            </div>
          </div>
        </Card>

        <Card 
          className="bg-gradient-to-br from-rose-50 to-rose-100 border-rose-200 hover:shadow-md transition-all cursor-pointer group"
          onClick={() => onNavigate('emotions')}
        >
          <div className="flex flex-col items-start gap-3">
            <div className="p-2 bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform">
              <Heart className="text-rose-500" size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-rose-900">{t.emotions}</h3>
              <p className="text-xs text-rose-700/80">{t.howAreYou}</p>
            </div>
          </div>
        </Card>
      </section>

      {/* Current Mood / Suggestion */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">{t.yourWellness}</h2>
          <Button variant="ghost" size="sm" onClick={() => onNavigate('emotions')} className="text-primary">
            {t.history} <ChevronRight size={16} />
          </Button>
        </div>
        
        {lastMood ? (
          <Card className="bg-card border-border">
            <div className="flex items-center gap-4">
              <div className="text-4xl bg-muted p-3 rounded-2xl">
                {lastMood.mood === 'happy' && '😀'}
                {lastMood.mood === 'calm' && '😌'}
                {lastMood.mood === 'anxious' && '😟'}
                {lastMood.mood === 'sad' && '😞'}
                {lastMood.mood === 'angry' && '😡'}
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{t.lastEntry}</p>
                <p className="font-medium text-lg capitalize">{lastMood.mood === 'happy' ? t.happy : lastMood.mood === 'calm' ? t.calm : lastMood.mood === 'anxious' ? t.anxious : lastMood.mood === 'sad' ? t.sad : t.angry}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(lastMood.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
            
            {/* Intelligent Suggestion */}
            {lastMood.mood === 'anxious' && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-4 pt-4 border-t border-border"
              >
                <p className="text-sm text-muted-foreground mb-3">
                  {t.suggestionAnxious}
                </p>
                <Button 
                  variant="primary" 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => onNavigate('breathe')}
                >
                  {t.startBreathing}
                </Button>
              </motion.div>
            )}
          </Card>
        ) : (
          <Card className="bg-muted/50 border-dashed border-2 flex flex-col items-center justify-center py-8 text-center">
            <p className="text-muted-foreground mb-4">{t.noMood}</p>
            <Button onClick={() => onNavigate('emotions')}>{t.registerNow}</Button>
          </Card>
        )}
      </section>

      {/* Charts Section */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">{t.yourWeek}</h2>
          <div className="flex bg-muted p-1 rounded-lg">
            <button 
              onClick={() => setChartType('mood')}
              className={`p-1.5 rounded-md transition-all ${chartType === 'mood' ? 'bg-white shadow-sm text-primary' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <Smile size={16} />
            </button>
            <button 
              onClick={() => setChartType('activity')}
              className={`p-1.5 rounded-md transition-all ${chartType === 'activity' ? 'bg-white shadow-sm text-primary' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <BarChart2 size={16} />
            </button>
          </div>
        </div>
        
        <Card className="h-64 flex flex-col p-4 relative overflow-hidden">
           <div className="absolute top-4 right-4 flex gap-3 text-xs font-medium">
             {chartType === 'mood' ? (
               <span className="text-indigo-400">{t.mood} (1-5)</span>
             ) : (
               <>
                 <span className="flex items-center gap-1 text-indigo-600"><div className="w-2 h-2 rounded-full bg-indigo-600"></div> {t.lessons}</span>
                 <span className="flex items-center gap-1 text-emerald-500"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> {t.sessions}</span>
               </>
             )}
           </div>

           <div className="flex-1 w-full mt-6">
             {chartType === 'mood' ? (
               moodHistory.length > 0 ? (
                 <MoodChart data={moodHistory} language={language} />
               ) : (
                 <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
                   {t.notEnoughMoodData}
                 </div>
               )
             ) : (
               (completedLessons.length > 0 || sessionsHistory.length > 0) ? (
                 <ActivityChart completedLessons={completedLessons} sessionsHistory={sessionsHistory} language={language} />
               ) : (
                 <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
                   {t.completeLessonsToSeeProgress}
                 </div>
               )
             )}
           </div>
        </Card>
      </section>

      {/* Focus Session CTA */}
      <Card 
        className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white border-none shadow-lg shadow-indigo-200 cursor-pointer"
        onClick={() => onNavigate('focus')}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg">{t.focusSession}</h3>
            <p className="text-indigo-100 text-sm">{t.improveProductivity}</p>
          </div>
          <div className="bg-white/20 p-3 rounded-full backdrop-blur-sm">
            <Timer className="text-white" size={24} />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Home;
