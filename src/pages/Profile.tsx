import React, { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { User, Settings, Globe, Award, Star, ChevronRight, Edit2, Check } from 'lucide-react';
import { translations } from '@/i18n/translations';

const Profile: React.FC = () => {
  const { name, xp, level, completedSessions, completedCourses, achievements, language, setName, setLanguage } = useAppStore();
  const [isEditingName, setIsEditingName] = useState(false);
  const [newName, setNewName] = useState(name);

  const t = translations[language];

  const handleSaveName = () => {
    if (newName.trim()) {
      setName(newName.trim());
      setIsEditingName(false);
    }
  };

  const achievementsList = [
    { id: 'first_mood', title: t.achievementsList.first_mood.title, description: t.achievementsList.first_mood.description, icon: '🌟' },
    { id: '7_day_streak', title: t.achievementsList['7_day_streak'].title, description: t.achievementsList['7_day_streak'].description, icon: '🔥' },
    { id: 'first_session', title: t.achievementsList.first_session.title, description: t.achievementsList.first_session.description, icon: '🧘' },
    { id: 'first_course', title: t.achievementsList.first_course.title, description: t.achievementsList.first_course.description, icon: '🎓' },
    { id: '10_moods', title: t.achievementsList['10_moods'].title, description: t.achievementsList['10_moods'].description, icon: '🧠' },
  ];

  return (
    <div className="space-y-6 pb-24 px-1">
      <header>
        <h1 className="text-3xl font-bold text-foreground mb-2">{t.profileTitle}</h1>
      </header>

      {/* User Info Card */}
      <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-none shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-3xl backdrop-blur-sm border-2 border-white/30">
            {name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            {isEditingName ? (
              <div className="flex items-center gap-2">
                <input 
                  type="text" 
                  value={newName} 
                  onChange={(e) => setNewName(e.target.value)}
                  className="bg-white/20 border border-white/30 rounded px-2 py-1 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 w-full"
                  autoFocus
                />
                <button onClick={handleSaveName} className="p-1 bg-white/20 rounded hover:bg-white/30">
                  <Check size={18} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold">{name}</h2>
                <button onClick={() => setIsEditingName(true)} className="opacity-70 hover:opacity-100">
                  <Edit2 size={16} />
                </button>
              </div>
            )}
            <p className="text-indigo-100 font-medium">{t.level} {level}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 bg-white/10 rounded-xl p-4 backdrop-blur-sm">
          <div className="text-center">
            <p className="text-2xl font-bold">{xp}</p>
            <p className="text-xs text-indigo-100 uppercase tracking-wider">{t.totalXp}</p>
          </div>
          <div className="text-center border-l border-white/20">
            <p className="text-2xl font-bold">{completedSessions}</p>
            <p className="text-xs text-indigo-100 uppercase tracking-wider">{t.sessions}</p>
          </div>
          <div className="text-center border-l border-white/20">
            <p className="text-2xl font-bold">{completedCourses.length}</p>
            <p className="text-xs text-indigo-100 uppercase tracking-wider">{t.completedCourses}</p>
          </div>
        </div>
      </Card>

      {/* Settings Section */}
      <section>
        <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
          <Settings size={20} className="text-muted-foreground" />
          {t.settings}
        </h3>
        
        <Card className="divide-y divide-border">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 text-blue-600 p-2 rounded-lg">
                <Globe size={20} />
              </div>
              <div>
                <p className="font-medium">{t.language}</p>
                <p className="text-xs text-muted-foreground">
                  {language === 'pt' ? t.portuguese : language === 'en' ? t.english : t.spanish}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                variant={language === 'pt' ? 'primary' : 'outline'} 
                onClick={() => setLanguage('pt')}
                className="text-xs h-8"
              >
                PT
              </Button>
              <Button 
                size="sm" 
                variant={language === 'en' ? 'primary' : 'outline'} 
                onClick={() => setLanguage('en')}
                className="text-xs h-8"
              >
                EN
              </Button>
              <Button 
                size="sm" 
                variant={language === 'es' ? 'primary' : 'outline'} 
                onClick={() => setLanguage('es')}
                className="text-xs h-8"
              >
                ES
              </Button>
            </div>
          </div>
        </Card>
      </section>

      {/* Achievements Section */}
      <section>
        <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
          <Award size={20} className="text-muted-foreground" />
          {t.achievements}
        </h3>
        
        <div className="grid grid-cols-1 gap-3">
          {achievementsList.map((achievement) => {
            const isUnlocked = achievements.includes(achievement.id);
            return (
              <Card key={achievement.id} className={`flex items-center gap-4 p-4 ${isUnlocked ? 'bg-card' : 'bg-muted/50 opacity-70'}`}>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${isUnlocked ? 'bg-yellow-100' : 'bg-gray-200 grayscale'}`}>
                  {achievement.icon}
                </div>
                <div className="flex-1">
                  <h4 className={`font-bold ${isUnlocked ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {achievement.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </div>
                {!isUnlocked && <Settings size={16} className="text-muted-foreground opacity-50" />}
                {isUnlocked && <Star size={16} className="text-yellow-500 fill-yellow-500" />}
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Profile;
