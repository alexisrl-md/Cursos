export function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
  }
}

export function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
  }
}

export function setupModalListeners(habitService, filterState, callbacks) {
  const { onCreateHabit, onRegisterCheckIn, onExport, onFilter } = callbacks;

  // Open create habit modal
  document.getElementById('openCreateModal').addEventListener('click', () => {
    openModal('createHabitModal');
  });

  // Open register modal
  document.getElementById('openRegisterModal').addEventListener('click', () => {
    const habits = habitService.listHabits();
    if (habits.length === 0) {
      callbacks.showMessage('Primero crea un hábito', 'error');
      return;
    }
    openModal('registerModal');
  });

  // Export habits
  document.getElementById('exportHabits').addEventListener('click', () => {
    onExport();
  });

  // Open filter modal
  document.getElementById('filterModalBtn').addEventListener('click', () => {
    openModal('filterModal');
  });

  // Filter form submission
  document.getElementById('filterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const values = Object.fromEntries(form);
    onFilter(values);
    closeModal('filterModal');
  });

  // Close modal buttons
  document.querySelectorAll('.close-modal').forEach((btn) => {
    btn.addEventListener('click', function () {
      closeModal(this.dataset.modal);
    });
  });

  // Cancel buttons
  document.querySelectorAll('.btn-secondary').forEach((btn) => {
    btn.addEventListener('click', function () {
      const modalId = this.dataset.modal;
      if (modalId) {
        closeModal(modalId);
      }
    });
  });

  // Click outside modal to close
  document.querySelectorAll('.modal').forEach((modal) => {
    modal.addEventListener('click', function (e) {
      if (e.target === this) {
        this.classList.remove('active');
      }
    });
  });

  // Create habit button
  document.getElementById('createHabitBtn').addEventListener('click', () => {
    const name = document.getElementById('habitName').value;
    const frequency = document.getElementById('habitFrequency').value;
    onCreateHabit(name, frequency);
  });

  // Check-in button
  document.getElementById('checkInBtn').addEventListener('click', () => {
    const habitId = parseInt(document.getElementById('habitSelect').value);
    const date = document.getElementById('checkInDate').value;
    onRegisterCheckIn(habitId, date);
  });
}

export function exportHabitsToCSV(habitService) {
  console.log('exporting habits to CSV');
  const habits = habitService.listHabits();
  const rows = habits
    .map((habit) => {
      return {
        name: habit.name,
        frequency: habit.frequency,
        count: habit.getLogs().length,
      }
    })
    .map(row => `${row.name},${row.frequency},${row.count}`)
    .join('\n');
  const blob = new Blob([rows], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'habits.csv';
  a.click();
}
