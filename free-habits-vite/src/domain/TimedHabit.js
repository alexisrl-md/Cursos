import { Habit } from './Habit.js';
import { DomainError } from './DomainError.js';
import { ERROR_CODES } from '../constants/index.js';

export class TimedHabit extends Habit {
  #targetMinutes;

  constructor(name, frequency, targetMinutes) {
    super(name, frequency);
    this.targetMinutes = targetMinutes;
  }

  get targetMinutes() {
    return this.#targetMinutes;
  }

  set targetMinutes(value) {
    const minutes = Number(value);
    if (isNaN(minutes) || minutes <= 0) {
      throw new DomainError(
        'El objetivo de tiempo debe ser un número positivo.',
        ERROR_CODES.INVALID_TARGET_MINUTES,
      );
    }
    if (minutes > 240) {
      throw new DomainError(
        'El objetivo no puede superar 240 minutos (4 horas).',
        ERROR_CODES.INVALID_TARGET_MINUTES,
      );
    }
    this.#targetMinutes = minutes;
  }

  toDisplayString() {
    const streak = this.calculateStreak();
    const streakEmoji = streak > 0 ? ` 🔥 ${streak}` : '';
    return `📌 ${this.name} (${this.frequency}) ⏱️ ${this.#targetMinutes} min${streakEmoji}`;
  }

  static daily(name, targetMinutes) {
    return new TimedHabit(name, 'daily', targetMinutes);
  }

  static weekly(name, targetMinutes) {
    return new TimedHabit(name, 'weekly', targetMinutes);
  }

  static monthly(name, targetMinutes) {
    return new TimedHabit(name, 'monthly', targetMinutes);
  }
}
