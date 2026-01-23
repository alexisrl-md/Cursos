export class MonthlyStreakCalculator {
  calculate(habit, logs, today) {
    if (logs.length === 0) {
      return 0;
    }

    const months = this.#groupByMonth(logs);
    const sortedMonths = Object.keys(months).sort((a, b) => b.localeCompare(a));

    let streak = 0;
    let expectedMonth = this.#getMonthKey(today);

    for (const month of sortedMonths) {
      if (month === expectedMonth) {
        streak++;
        expectedMonth = this.#getPreviousMonth(expectedMonth);
      } else {
        break;
      }
    }

    return streak;
  }

  #groupByMonth(logs) {
    const months = {};
    logs.forEach((log) => {
      const monthKey = log.substring(0, 7);
      if (!months[monthKey]) {
        months[monthKey] = [];
      }
      months[monthKey].push(log);
    });
    return months;
  }

  #getMonthKey(date) {
    const d = typeof date === 'string' ? new Date(date) : date;
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
  }

  #getPreviousMonth(monthKey) {
    const [year, month] = monthKey.split('-').map(Number);
    let prevYear = year;
    let prevMonth = month - 1;

    if (prevMonth < 1) {
      prevYear--;
      prevMonth = 12;
    }

    return `${prevYear}-${String(prevMonth).padStart(2, '0')}`;
  }
}
