export class FilterState {
  #filters = {
    frequency: 'all',
    streakStatus: 'all',
    minStreak: 0,
    search: ''
  };

  #observers = [];

  get filters() {
    return { ...this.#filters };
  }

  setFilter(key, value) {
    this.#filters[key] = value;
    this.notify();
  }

  setFilters(newFilters) {
    this.#filters = { ...this.#filters, ...newFilters };
    this.notify();
  }

  reset() {
    this.#filters = {
      frequency: 'all',
      streakStatus: 'all',
      minStreak: 0,
      search: ''
    };
    this.notify();
  }

  subscribe(observerFn) {
    this.#observers.push(observerFn);
  }

  unsubscribe(observerFn) {
    this.#observers = this.#observers.filter(o => o !== observerFn);
  }

  notify() {
    this.#observers.forEach(observerFn => observerFn(this.#filters));
  }
}
