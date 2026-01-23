import Chart from 'chart.js/auto';

export function getCheckInsByDayOfWeek(habitService) {
  const habits = habitService.listHabits();
  const daysOfWeek = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const allLogs = habits.flatMap(habit => habit.getLogs());
  const checkInsByDay = daysOfWeek.reduce((acc, day) => {
    acc[day] = allLogs.filter(log => new Date(log).getDay() === daysOfWeek.indexOf(day)).length;
    return acc;
  }, {});
  return checkInsByDay;
}

export function renderCheckInsByDayOfWeek(habitService) {
  const checkInsByDay = getCheckInsByDayOfWeek(habitService);
  const ctx = document.getElementById('checkInsByDayChart');

  if (!ctx) return;

  const labels = Object.keys(checkInsByDay);
  const data = Object.values(checkInsByDay);

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Check-ins',
        data: data,
        backgroundColor: [
          'rgba(255, 99, 132, 0.7)',
          'rgba(255, 159, 64, 0.7)',
          'rgba(255, 205, 86, 0.7)',
          'rgba(75, 192, 192, 0.7)',
          'rgba(54, 162, 235, 0.7)',
          'rgba(153, 102, 255, 0.7)',
          'rgba(201, 203, 207, 0.7)'
        ],
        borderColor: [
          'rgb(255, 99, 132)',
          'rgb(255, 159, 64)',
          'rgb(255, 205, 86)',
          'rgb(75, 192, 192)',
          'rgb(54, 162, 235)',
          'rgb(153, 102, 255)',
          'rgb(201, 203, 207)'
        ],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        title: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 1
          }
        }
      }
    }
  });
}
