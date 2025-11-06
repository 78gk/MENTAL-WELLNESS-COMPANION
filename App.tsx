
import React, { useState } from 'react';
import type { ChatMessage, MoodEntry } from './types';
import Chatbot from './components/Chatbot';
import MoodTracker from './components/MoodTracker';

export default function App(): React.ReactElement {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "Hello! I'm your Mental Wellness Companion. I'm here to listen and support you using principles of Cognitive Behavioral Therapy. How are you feeling today?",
    },
  ]);
  
  const [moodData, setMoodData] = useState<MoodEntry[]>([]);

  const addMessage = (message: ChatMessage) => {
    setMessages((prevMessages) => [...prevMessages, message]);
  };

  const addMoodEntry = (mood: number) => {
    const newEntry: MoodEntry = {
      timestamp: new Date(),
      mood,
      name: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    };
    setMoodData(prevData => [...prevData, newEntry].slice(-30)); // Keep last 30 entries
  };
  
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
      <header className="bg-white dark:bg-slate-800/50 shadow-sm sticky top-0 backdrop-blur-md z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-xl sm:text-2xl font-bold text-sky-600 dark:text-sky-400">
              Mental Wellness Companion
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 hidden sm:block">Your space for reflection and growth</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2 mb-8 lg:mb-0">
            <Chatbot messages={messages} onNewMessage={addMessage} />
          </div>
          <div className="lg:col-span-1">
            <MoodTracker moodData={moodData} onAddMood={addMoodEntry} />
          </div>
        </div>
      </main>
    </div>
  );
}
