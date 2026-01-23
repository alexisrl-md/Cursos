import { Habit } from '../domain/Habit.js';

export class LocalStorageHabitRepository {
  #storageKey;
  #habitsMap = new Map();
  #habitsIds = [];

  constructor(storageKey = 'habits') {
    this.#storageKey = storageKey;
    this.#loadFromStorage();
  }

  #loadFromStorage() {
    try {
      const data = localStorage.getItem(this.#storageKey);
      if (data) {
        const parsed = JSON.parse(data);
        parsed.forEach((item) => {
          this.#habitsMap.set(item.id, Habit.fromJSON(item));
        });
        this.#habitsIds = Array.from(this.#habitsMap.keys());
      }
    } catch (error) {
      console.error('Error loading habits from localStorage:', error);
      this.#habitsMap.clear();
    }
  }

  #saveToStorage() {
    try {
      const data = Array.from(this.#habitsMap.values()).map((habit) => habit.toJSON());
      localStorage.setItem(this.#storageKey, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving habits to localStorage:', error);
    }
  }

  save(habit) {
    this.#habitsMap.set(habit.id, habit);
    if (!this.#habitsIds.includes(habit.id)) {
      this.#habitsIds.push(habit.id);
    }
    this.#saveToStorage();
  }

  getById(id) {
    return this.#habitsMap.get(id) || null;
  }

  list() {
    return this.#habitsIds.map((id) => this.#habitsMap.get(id));
  }

  delete(id) {
    const hasHabit = this.#habitsMap.has(id);
    if (hasHabit) {
      this.#habitsMap.delete(id);
      this.#habitsIds = this.#habitsIds.filter((habitId) => habitId !== id);
      this.#saveToStorage();
      return true;
    }
    return false;
  }
}
