import type { Badge } from '../types/gamification';

export const BADGES: Badge[] = [
  { id: 'first-splash', name: 'First Splash', description: 'Complete Module 1', icon: '💧', criteria: 'module-1' },
  { id: 'gear-up', name: 'Geared Up', description: 'Complete Module 2', icon: '🤿', criteria: 'module-2' },
  { id: 'installed', name: 'Sea Legs', description: 'Complete Module 3', icon: '⚓', criteria: 'module-3' },
  { id: 'configured', name: 'Navigator', description: 'Complete Module 4', icon: '🧭', criteria: 'module-4' },
  { id: 'connected', name: 'Signal Flare', description: 'Complete Module 5', icon: '🏮', criteria: 'module-5' },
  { id: 'conversant', name: 'First Contact', description: 'Complete Module 6', icon: '💬', criteria: 'module-6' },
  { id: 'skilled', name: 'Treasure Hunter', description: 'Complete Module 7', icon: '🗝️', criteria: 'module-7' },
  { id: 'secured', name: 'Fortress', description: 'Complete Module 8', icon: '🛡️', criteria: 'module-8' },
  { id: 'perfect-quiz', name: 'Sharp Claw', description: 'Get 100% on any quiz (first try)', icon: '🦞', criteria: 'perfect-any' },
  { id: 'all-perfect', name: 'Lobster Legend', description: 'Get 100% on ALL quizzes (first try)', icon: '👑', criteria: 'perfect-all' },
  { id: 'course-complete', name: 'Ocean Master', description: 'Complete all 8 modules', icon: '🔱', criteria: 'all-modules' },
  { id: 'streak-3', name: 'Tidal Regular', description: '3-day learning streak', icon: '🌊', criteria: 'streak-3' },
  { id: 'streak-7', name: 'Current Rider', description: '7-day learning streak', icon: '🏄', criteria: 'streak-7' },
  { id: 'speed-demon', name: 'Speed Claw', description: 'Complete a module in under 10 minutes', icon: '⚡', criteria: 'speed' },
];

export function getBadgeById(id: string): Badge | undefined {
  return BADGES.find(b => b.id === id);
}
