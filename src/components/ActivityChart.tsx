import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { CompletedLesson, SessionEntry } from '@/store/useAppStore';
import { format, subDays, isSameDay } from 'date-fns';
import { ptBR, enUS, es, type Locale } from 'date-fns/locale';

interface ActivityChartProps {
  completedLessons: CompletedLesson[];
  sessionsHistory: SessionEntry[];
  language: string;
}

export const ActivityChart: React.FC<ActivityChartProps> = ({ completedLessons, sessionsHistory, language }) => {
  const locales: Record<string, Locale> = { pt: ptBR, en: enUS, es: es };
  const currentLocale = locales[language] || ptBR;

  // Process data for the last 7 days
  const chartData = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(new Date(), 6 - i);
    
    const dayLessons = completedLessons.filter(l => isSameDay(new Date(l.timestamp), date));
    const daySessions = sessionsHistory.filter(s => isSameDay(new Date(s.timestamp), date));
    
    return {
      name: format(date, 'EEE', { locale: currentLocale }),
      lessons: dayLessons.length,
      sessions: daySessions.length,
      total: dayLessons.length + daySessions.length
    };
  });

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 12, fill: '#9CA3AF' }} 
            dy={10}
          />
          <YAxis hide allowDecimals={false} />
          <Tooltip 
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            cursor={{ fill: '#F3F4F6' }}
          />
          <Bar dataKey="lessons" name={language === 'pt' ? 'Aulas' : language === 'en' ? 'Lessons' : 'Clases'} stackId="a" fill="#4F46E5" radius={[0, 0, 4, 4]} />
          <Bar dataKey="sessions" name={language === 'pt' ? 'Sessões' : language === 'en' ? 'Sessions' : 'Sesiones'} stackId="a" fill="#10B981" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
