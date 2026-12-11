function getTodayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function calculateStreaks(completedDates = [], referenceDate = getTodayString()) {
  if (!completedDates || completedDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0, isCompletedToday: false };
  }

  const uniqueDates = Array.from(new Set(completedDates)).sort();
  const dateSet = new Set(uniqueDates);
  const isCompletedToday = dateSet.has(referenceDate);

  let currentStreak = 0;
  let cursor = new Date(referenceDate + 'T00:00:00');

  if (!isCompletedToday) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (true) {
    const year = cursor.getFullYear();
    const month = String(cursor.getMonth() + 1).padStart(2, '0');
    const day = String(cursor.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;

    if (dateSet.has(dateStr)) {
      currentStreak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  let longestStreak = 0;
  let tempStreak = 0;
  let previousDate = null;

  for (const dateStr of uniqueDates) {
    const currentDate = new Date(dateStr + 'T00:00:00');
    if (!previousDate) {
      tempStreak = 1;
    } else {
      const diffTime = currentDate - previousDate;
      const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        tempStreak++;
      } else if (diffDays > 1) {
        tempStreak = 1;
      }
    }
    if (tempStreak > longestStreak) {
      longestStreak = tempStreak;
    }
    previousDate = currentDate;
  }

  return {
    currentStreak,
    longestStreak,
    isCompletedToday
  };
}

module.exports = {
  getTodayString,
  calculateStreaks
};
