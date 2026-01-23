import { Habit, DomainError } from '../domain/index.js';
import { ERROR_CODES } from '../constants/index.js';

export class HabitService {
  #repository;
  #filterState;

  constructor(repository, filterState) {
    this.#repository = repository;
    this.#filterState = filterState;
  }

  createHabit(name, frequency) {
    if (!name || name.trim().length === 0) {
      throw new DomainError('El nombre del hábito es obligatorio', ERROR_CODES.INVALID_NAME);
    }

    const habit = new Habit(name.trim(), frequency);
    this.#repository.save(habit);
    return habit;
  }

  checkIn(habitId, date) {
    const habit = this.#repository.getById(habitId);

    if (!habit) {
      throw new DomainError('Hábito no encontrado', ERROR_CODES.HABIT_NOT_FOUND);
    }

    const result = habit.registerCheckIn(date);
    this.#repository.save(habit);
    return result;
  }

  removeCheckIn(habitId, date) {
    const habit = this.#repository.getById(habitId);

    if (!habit) {
      throw new DomainError('Hábito no encontrado', ERROR_CODES.HABIT_NOT_FOUND);
    }

    const result = habit.removeCheckIn(date);
    this.#repository.save(habit);
    return result;
  }

  listHabits() {
    return this.#repository.list();
  }

  listFilteredHabits() {
    const habits = this.#repository.list();
    return this.#applyFilters(habits, this.#filterState.filters);
  }

  #applyFilters(habits, filters) {
    return habits.filter(habit => {
      // Filtro por frecuencia
      if (filters.frequency !== 'all' && habit.frequency !== filters.frequency) {
        return false;
      }

      // Filtro por estado de racha
      const streak = habit.calculateStreak();
      if (filters.streakStatus === 'active' && streak === 0) {
        return false;
      }
      if (filters.streakStatus === 'inactive' && streak > 0) {
        return false;
      }

      // Filtro por racha mínima
      if (streak < filters.minStreak) {
        return false;
      }

      // Filtro por búsqueda
      if (filters.search && !habit.name.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }

      return true;
    });
  }

  getHabitById(habitId) {
    return this.#repository.getById(habitId);
  }

  deleteHabit(habitId) {
    return this.#repository.delete(habitId);
  }

  getFilterState() {
    return this.#filterState;
  }
}
