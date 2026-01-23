const DAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const MONTHS = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

export function getCurrentMonthDays() {
  const dates = [];
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const currentDay = today.getDate();

  for (let day = 1; day <= currentDay; day++) {
    const date = new Date(year, month, day);
    dates.push(date.toISOString().split('T')[0]);
  }

  return dates;
}

export function updateDateTime() {
  const now = new Date();

  document.getElementById('dayNumber').textContent = now.getDate();
  document.getElementById('monthName').textContent = MONTHS[now.getMonth()];
  document.getElementById('dayName').textContent = DAYS[now.getDay()];
}

export function getTodayString() {
  return new Date().toISOString().split('T')[0];
}

export { DAYS, MONTHS };
