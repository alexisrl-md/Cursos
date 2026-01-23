import { DomainError } from './DomainError.js';
import { LogTracker } from './LogTracker.js';
import { STREAK_CALCULATORS } from './streaks/index.js';
import { ERROR_CODES } from '../constants/index.js';

export class Habit {
  #name;
  #frequency;
  #id;
  #tracker;
  #createdAt;

  constructor(name, frequency, { id = null, createdAt = null, logs = [] } = {}) {
    this.#id = id ?? Habit.createId();
    this.name = name;
    this.frequency = frequency;
    this.#createdAt = createdAt ?? new Date().toISOString();
    this.#tracker = new LogTracker(logs);
  }

  get name() {
    return this.#name;
  }

  set name(value) {
    const normalized = value.trim();
    if (normalized.length < 3) {
      throw new DomainError(
        'El nombre del hábito debe tener al menos 3 caracteres.',
        ERROR_CODES.INVALID_NAME,
      );
    }
    this.#name = normalized;
  }

  get frequency() {
    return this.#frequency;
  }

  set frequency(value) {
    const validFrequencies = ['daily', 'weekly', 'monthly'];
    if (!validFrequencies.includes(value)) {
      throw new DomainError(
        'La frecuencia debe ser "daily", "weekly" o "monthly".',
        ERROR_CODES.INVALID_FREQUENCY,
      );
    }
    this.#frequency = value;
  }

  get id() {
    return this.#id;
  }

  get createdAt() {
    return this.#createdAt;
  }

  rename(newName) {
    this.name = newName;
  }

  #validateDate(date) {
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    if (!regex.test(date)) {
      throw new DomainError(
        'Fecha inválida. Formato esperado: YYYY-MM-DD',
        ERROR_CODES.INVALID_DATE,
      );
    }

    const parsed = new Date(date + 'T00:00:00');
    if (isNaN(parsed.getTime())) {
      throw new DomainError('La fecha no es válida.', ERROR_CODES.INVALID_DATE);
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (parsed > today) {
      throw new DomainError(
        'No se pueden registrar check-ins en fechas futuras.',
        ERROR_CODES.FUTURE_DATE,
      );
    }

    return date;
  }

  #checkDuplicateCheckIn(date) {
    const logs = this.getLogs();
    if (logs.includes(date)) {
      throw new DomainError(
        `Ya existe un check-in para la fecha ${date}.`,
        ERROR_CODES.DUPLICATE_CHECKIN,
      );
    }
  }

  registerCheckIn(date) {
    const validDate = this.#validateDate(date);
    this.#checkDuplicateCheckIn(validDate);

    const created = this.#tracker.addLog(validDate);
    if (!created) {
      return null;
    }
    return {
      habitId: this.id,
      date: created,
    };
  }

  getLogs() {
    return this.#tracker.getLogs();
  }

  removeCheckIn(date) {
    return this.#tracker.removeLog(date);
  }

  toDisplayString() {
    const streak = this.calculateStreak();
    const streakEmoji = streak > 0 ? ` 🔥 ${streak}` : '';
    return `📌 ${this.name} (${this.frequency})${streakEmoji}`;
  }

  calculateStreak(today = new Date()) {
    const calculator = STREAK_CALCULATORS[this.frequency];

    if (!calculator) {
      return 0;
    }

    return calculator.calculate(this, this.getLogs(), today);
  }

  static createId() {
    return Date.now() + Math.floor(Math.random() * 1000);
  }

  static daily(name) {
    return new Habit(name, 'daily');
  }

  static weekly(name) {
    return new Habit(name, 'weekly');
  }

  static monthly(name) {
    return new Habit(name, 'monthly');
  }

  toJSON() {
    return {
      id: this.#id,
      name: this.#name,
      frequency: this.#frequency,
      createdAt: this.#createdAt,
      logs: this.getLogs(),
    };
  }

  static fromJSON(data) {
    return new Habit(data.name, data.frequency, {
      id: data.id,
      createdAt: data.createdAt,
      logs: data.logs || [],
    });
  }
}
