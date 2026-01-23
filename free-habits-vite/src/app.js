// Constants
import { MAX_HABITS } from './constants/index.js';

// State
import { FilterState } from './state/index.js';

// Repositories
import { LocalStorageHabitRepository } from './repositories/index.js';

// Services
import { HabitService } from './services/index.js';

// UI
import {
  showMessage,
  safeAction,
  setupModalListeners,
  exportHabitsToCSV,
  closeModal,
  renderHabits,
  renderStreaks,
  renderDashboardStats,
  renderQuote,
  renderCheckInsByDayOfWeek
} from './ui/index.js';

// Utils
import { updateDateTime, getTodayString } from './utils/index.js';

// Initialize state and services
const filterState = new FilterState();
const habitRepository = new LocalStorageHabitRepository('habits');
const habitService = new HabitService(habitRepository, filterState);

// Subscribe to filter changes
filterState.subscribe(() => {
  renderHabits(habitService, handleCheckboxClick);
  renderDashboardStats(habitService);
});

// Habit actions
function addHabit(name, frequency) {
  const currentHabits = habitService.listHabits();

  if (currentHabits.length >= MAX_HABITS) {
    showMessage('Has alcanzado el límite de 5 hábitos', 'error');
    return null;
  }

  try {
    const habit = habitService.createHabit(name, frequency);
    return habit;
  } catch (error) {
    showMessage(error.message, 'error');
    return null;
  }
}

function logHabit(habitId, date) {
  try {
    return habitService.checkIn(habitId, date);
  } catch (error) {
    showMessage(error.message, 'error');
    return null;
  }
}

function removeLog(habitId, date) {
  try {
    habitService.removeCheckIn(habitId, date);
  } catch (error) {
    console.error('Error removing check-in:', error);
  }
}

// Checkbox click handler
function handleCheckboxClick(habitId, date, isChecked, element) {
  if (isChecked) {
    removeLog(habitId, date);
    element.classList.remove('checked');
    showMessage('Check-in removido', 'success');
    renderStreaks(habitService);
  } else {
    const log = logHabit(habitId, date);
    if (log) {
      element.classList.add('checked');
      showMessage('Check-in registrado', 'success');
      renderStreaks(habitService);
    }
  }
}

// Modal callbacks
function handleCreateHabit(name, frequency) {
  safeAction(
    () => addHabit(name, frequency),
    (habit) => {
      if (habit) {
        showMessage(`Hábito "${habit.name}" creado exitosamente`, 'success');
        document.getElementById('habitName').value = '';
        renderHabits(habitService, handleCheckboxClick);
        closeModal('createHabitModal');

        const currentHabits = habitService.listHabits();
        if (currentHabits.length >= MAX_HABITS) {
          showMessage('Has alcanzado el límite máximo de 5 hábitos', 'success');
        }
      }
    },
  );
}

function handleRegisterCheckIn(habitId, date) {
  if (!habitId || !date) {
    showMessage('Selecciona un hábito y una fecha', 'error');
    return;
  }

  const log = logHabit(habitId, date);
  if (log) {
    const habit = habitService.getHabitById(habitId);
    showMessage(`Check-in registrado para ${habit.name}`, 'success');
    renderHabits(habitService, handleCheckboxClick);
    closeModal('registerModal');
  }
}

function handleExport() {
  exportHabitsToCSV(habitService);
}

function handleFilter(values) {
  filterState.setFilters(values);
}

// Initialize application
export function initApp() {
  // Set today's date in check-in input
  document.getElementById('checkInDate').value = getTodayString();

  // Update date/time display
  updateDateTime();

  // Setup modal listeners with callbacks
  setupModalListeners(habitService, filterState, {
    onCreateHabit: handleCreateHabit,
    onRegisterCheckIn: handleRegisterCheckIn,
    onExport: handleExport,
    onFilter: handleFilter,
    showMessage
  });

  // Initial render
  renderHabits(habitService, handleCheckboxClick);
  renderQuote();
  renderDashboardStats(habitService);
  renderCheckInsByDayOfWeek(habitService);
}

// Export habitService for external access if needed
export { habitService, filterState };
