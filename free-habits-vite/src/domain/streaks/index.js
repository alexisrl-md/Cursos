import { DailyStreakCalculator } from './DailyStreakCalculator.js';
import { WeeklyStreakCalculator } from './WeeklyStreakCalculator.js';
import { MonthlyStreakCalculator } from './MonthlyStreakCalculator.js';

export const STREAK_CALCULATORS = {
  daily: new DailyStreakCalculator(),
  weekly: new WeeklyStreakCalculator(),
  monthly: new MonthlyStreakCalculator(),
};

export { DailyStreakCalculator, WeeklyStreakCalculator, MonthlyStreakCalculator };
