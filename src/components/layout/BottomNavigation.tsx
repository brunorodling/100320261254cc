import React from 'react';
import { Home, Wind, Heart, Timer, BookOpen, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/useAppStore';
import { translations } from '@/i18n/translations';

interface BottomNavigationProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({ currentTab, onTabChange }) => {
  const { language } = useAppStore();
  const t = translations[language];

  const tabs = [
    { id: 'home', label: t.home, icon: Home },
    { id: 'breathe', label: t.breathe, icon: Wind },
    { id: 'emotions', label: t.emotions, icon: Heart },
    { id: 'focus', label: t.focus, icon: Timer },
    { id: 'training', label: t.training, icon: BookOpen },
    { id: 'profile', label: t.profile, icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/80 backdrop-blur-lg pb-safe">
      <div className="flex h-16 items-center justify-between px-1 sm:justify-around sm:px-2">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          const Icon = tab.icon;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                'flex flex-col items-center justify-center gap-0.5 p-1 sm:gap-1 sm:p-2 transition-colors duration-200 flex-1',
                isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <div className={cn("relative p-1 rounded-xl transition-all", isActive && "bg-primary/10")}>
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} className="sm:w-6 sm:h-6" />
              </div>
              <span className={cn(
                "font-medium text-center truncate w-full px-0.5",
                language === 'es' ? "text-[8px] sm:text-[10px]" : "text-[10px]"
              )}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
