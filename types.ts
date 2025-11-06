
export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface MoodEntry {
  timestamp: Date;
  mood: number; // e.g., 1 to 5 scale
  name: string; // Formatted date string for chart label
}

export interface MoodOption {
  level: number;
  emoji: string;
  label: string;
  color: string;
}
