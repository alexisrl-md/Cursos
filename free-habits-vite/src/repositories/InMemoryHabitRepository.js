export class InMemoryHabitRepository {
  #habits = [];

  save(habit) {
    const index = this.#habits.findIndex((h) => h.id === habit.id);
    if (index !== -1) {
      this.#habits[index] = habit;
    } else {
      this.#habits.push(habit);
    }
  }

  getById(id) {
    return this.#habits.find((h) => h.id === id) || null;
  }

  list() {
    return [...this.#habits];
  }

  delete(id) {
    const index = this.#habits.findIndex((h) => h.id === id);
    if (index !== -1) {
      this.#habits.splice(index, 1);
      return true;
    }
    return false;
  }
}
