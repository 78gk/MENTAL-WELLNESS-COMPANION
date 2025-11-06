
import React from 'react';
import type { MoodEntry, MoodOption } from '../types';
import MoodChart from './MoodChart';

interface MoodTrackerProps {
  moodData: MoodEntry[];
  onAddMood: (mood: number) => void;
}

const moodOptions: MoodOption[] = [
  { level: 5, emoji: '😊', label: 'Great', color: 'text-green-500' },
  { level: 4, emoji: '🙂', label: 'Good', color: 'text-lime-500' },
  { level: 3, emoji: '😐', label: 'Okay', color: 'text-yellow-500' },
  { level: 2, emoji: '😕', label: 'Bad', color: 'text-orange-500' },
  { level: 1, emoji: '😢', label: 'Awful', color: 'text-red-500' },
];

export default function MoodTracker({ moodData, onAddMood }: MoodTrackerProps): React.ReactElement {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200 mb-1">
          How are you feeling now?
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Log your current mood to track your progress.
        </p>
      </div>
      <div className="flex justify-around items-center bg-slate-100 dark:bg-slate-700/50 p-3 rounded-lg">
        {moodOptions.map(({ level, emoji, label, color }) => (
          <button
            key={level}
            onClick={() => onAddMood(level)}
            className="flex flex-col items-center space-y-1 text-slate-600 dark:text-slate-300 hover:scale-110 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-md"
            aria-label={`Log mood as ${label}`}
          >
            <span className={`text-4xl ${color}`}>{emoji}</span>
            <span className="text-xs font-medium">{label}</span>
          </button>
        ))}
      </div>
      <div>
         <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200 mb-2">Mood History</h3>
         <div className="h-64 w-full p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
           {moodData.length > 0 ? (
            <MoodChart data={moodData} />
           ) : (
             <div className="flex items-center justify-center h-full">
               <p className="text-sm text-slate-400 dark:text-slate-500">No mood data yet. Log your mood to see the chart!</p>
             </div>
           )}
         </div>
      </div>
    </div>
  );
}
