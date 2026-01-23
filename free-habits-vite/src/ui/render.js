import { MAX_HABITS } from '../constants/index.js';
import { getCurrentMonthDays } from '../utils/date.js';
import { getRandomQuote } from '../utils/quotes.js';
import { showMessage } from './messages.js';

let dailyQuoteText = getRandomQuote();

export function renderStreaks(habitService) {
  const habits = habitService.listHabits();
  const streaksContainer = document.getElementById('streaksContainer');

  if (habits.length === 0) {
    streaksContainer.innerHTML =
      '<p class="empty-state">Las rachas aparecerán aquí cuando registres hábitos.</p>';
    return;
  }

  const streakCards = habits
    .map((habit) => {
      const streak = habit.calculateStreak();
      const logs = habit.getLogs();
      const frequencyText = habit.frequency === 'daily' ? 'días' : 'semanas';
      const streakClass = streak > 0 ? 'streak-active' : 'streak-inactive';

      return `
        <div class="streak-card ${streakClass}">
          <div class="streak-header">
            <span class="streak-habit-name">${habit.name}</span>
            <span class="streak-frequency">${
              habit.frequency === 'daily' ? 'Diario' : 'Semanal'
            }</span>
          </div>
          <div class="streak-body">
            <div class="streak-number">
              <span class="streak-flame">🔥</span>
              <span class="streak-count">${streak}</span>
              <span class="streak-label">${frequencyText} seguidos</span>
            </div>
            <div class="streak-stats">
              <span class="check-count">✓ ${logs.length} check-ins totales</span>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  streaksContainer.innerHTML = streakCards;
}

export function renderHabits(habitService, onCheckboxClick) {
  const habits = habitService.listFilteredHabits();
  const habitsTable = document.getElementById('habitsTable');
  const habitSelect = document.getElementById('habitSelect');
  const createHabitBtn = document.getElementById('openCreateModal');

  if (habits.length === 0) {
    habitsTable.innerHTML =
      '<p class="empty-state">No hay hábitos. Haz clic en "Crear Hábito" para comenzar.</p>';
    habitSelect.innerHTML = '<option value="">Selecciona un hábito</option>';
    createHabitBtn.style.display = 'block';
    renderStreaks(habitService);
    return;
  }

  if (habits.length >= MAX_HABITS) {
    createHabitBtn.style.display = 'none';
  } else {
    createHabitBtn.style.display = 'block';
  }

  const monthDays = getCurrentMonthDays();

  const headerRow = `
    <div class="habit-row habit-header">
      <span class="habit-day-label">Día</span>
      ${habits.map((habit) => `<span class="habit-name">${habit.name}</span>`).join('')}
    </div>
  `;

  const dayRows = monthDays
    .map((date, index) => {
      const dateObj = new Date(date + 'T00:00:00');
      const dayLabel = String(dateObj.getDate()).padStart(2, '0');

      return `
        <div class="habit-row">
          <span class="habit-day">${dayLabel}</span>
          ${habits
            .map((habit) => {
              const habitLogs = habit.getLogs();
              const isChecked = habitLogs.includes(date);
              return `<div class="habit-checkbox ${isChecked ? 'checked' : ''}" 
                         data-habit-id="${habit.id}" 
                         data-date="${date}"></div>`;
            })
            .join('')}
        </div>
      `;
    })
    .join('');

  habitsTable.innerHTML = headerRow + dayRows;

  habitSelect.innerHTML =
    '<option value="">Selecciona un hábito</option>' +
    habits.map((habit) => `<option value="${habit.id}">${habit.name}</option>`).join('');

  attachCheckboxListeners(onCheckboxClick);
  renderStreaks(habitService);
}

function attachCheckboxListeners(onCheckboxClick) {
  document.querySelectorAll('.habit-checkbox').forEach((checkbox) => {
    checkbox.addEventListener('click', function () {
      const habitId = parseInt(this.dataset.habitId);
      const date = this.dataset.date;
      const isChecked = this.classList.contains('checked');
      onCheckboxClick(habitId, date, isChecked, this);
    });
  });
}

export function getDashboardStats(habitService) {
  const habits = habitService.listFilteredHabits();

  const initValue = {
    totalHabits: 0,
    totalCheckIns: 0,
    totalStreak: 0,
    maxStreak: 0,
    activeHabits: 0
  };

  return habits.reduce((acc, habit) => {
    const logs = habit.getLogs();
    const streak = habit.calculateStreak();
    const isActive = streak > 0;

    return {
      ...acc,
      totalHabits: acc.totalHabits + 1,
      totalCheckIns: acc.totalCheckIns + logs.length,
      totalStreak: acc.totalStreak + streak,
      maxStreak: Math.max(acc.maxStreak, streak),
      activeHabits: acc.activeHabits + (isActive ? 1 : 0),
    }
  }, initValue);
}

export function renderDashboardStats(habitService) {
  const stats = getDashboardStats(habitService);
  const container = document.getElementById('statsDashboard');

  if (!container) return;

  container.innerHTML = `
    <div class="stat-card">
        <span class="stat-emoji">📝</span>
        <span class="stat-value">${stats.totalHabits}</span>
        <span class="stat-label">Hábitos</span>
    </div>
    <div class="stat-card">
        <span class="stat-emoji">✅</span>
        <span class="stat-value">${stats.totalCheckIns}</span>
        <span class="stat-label">Check-ins</span>
    </div>
    <div class="stat-card">
        <span class="stat-emoji">🔥</span>
        <span class="stat-value">${stats.totalStreak}</span>
        <span class="stat-label">Racha Total</span>
    </div>
    <div class="stat-card">
        <span class="stat-emoji">🏆</span>
        <span class="stat-value">${stats.maxStreak}</span>
        <span class="stat-label">Racha Máx</span>
    </div>
     <div class="stat-card">
        <span class="stat-emoji">⚡</span>
        <span class="stat-value">${stats.activeHabits}</span>
        <span class="stat-label">Activos</span>
    </div>
  `;
}

export function renderQuote() {
  const savedQuote = document.getElementById('savedQuote');
  savedQuote.textContent = dailyQuoteText || 'Escribe tu frase del día...';
}
