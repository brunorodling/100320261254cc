import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { MoodEntry } from '@/store/useAppStore';
import { format, subDays, isSameDay } from 'date-fns';
import { ptBR, enUS, es, type Locale } from 'date-fns/locale';

interface MoodChartProps {
  data: MoodEntry[];
  language: string;
}

export const MoodChart: React.FC<MoodChartProps> = ({ data, language }) => {
  const locales: Record<string, Locale> = { pt: ptBR, en: enUS, es: es };
  const currentLocale = locales[language] || ptBR;

  // Process data for the last 7 days
  const chartData = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(new Date(), 6 - i);
    const dayMoods = data.filter(entry => isSameDay(new Date(entry.timestamp), date));
    
    // Calculate average mood score (1-5)
    // happy: 5, calm: 4, anxious: 2, sad: 1, angry: 1 (simplified)
    // Let's map: happy=5, calm=4, anxious=3, sad=2, angry=1
    let score = 0;
    if (dayMoods.length > 0) {
      const sum = dayMoods.reduce((acc, curr) => {
        switch (curr.mood) {
          case 'happy': return acc + 5;
          case 'calm': return acc + 4;
          case 'anxious': return acc + 3; // Anxiety is high energy but negative? Let's keep it simple.
          case 'sad': return acc + 2;
          case 'angry': return acc + 1;
          default: return acc;
        }
      }, 0);
      score = sum / dayMoods.length;
    }

    return {
      name: format(date, 'EEE', { locale: currentLocale }),
      score: score || null, // null for gaps
    };
  });

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 12, fill: '#9CA3AF' }} 
            dy={10}
          />
          <YAxis hide domain={[0, 6]} />
          <Tooltip 
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            cursor={{ stroke: '#8884d8', strokeWidth: 2 }}
          />
          <Area 
            type="monotone" 
            dataKey="score" 
            stroke="#8884d8" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorScore)" 
            connectNulls
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
