const { readData } = require('../db');
const { getTodayString } = require('../utils/streakCalculator');

exports.getSummary = (req, res) => {
  try {
    const targetDate = req.query.date || getTodayString();
    const data = readData();

    const totalHabits = data.habits.length;
    const completedHabits = data.habits.filter((h) =>
      Array.isArray(h.completedDates) && h.completedDates.includes(targetDate)
    ).length;

    const habitPercentage = totalHabits > 0
      ? Math.round((completedHabits / totalHabits) * 100)
      : 0;

    const totalTasks = data.tasks.length;
    const completedTasks = data.tasks.filter((t) => t.isCompleted === true).length;
    const taskPercentage = totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

    const combinedTotal = totalHabits + totalTasks;
    const combinedCompleted = completedHabits + completedTasks;
    const overallPercentage = combinedTotal > 0
      ? Math.round((combinedCompleted / combinedTotal) * 100)
      : 0;

    res.status(200).json({
      date: targetDate,
      habits: {
        total: totalHabits,
        completed: completedHabits,
        percentage: habitPercentage
      },
      tasks: {
        total: totalTasks,
        completed: completedTasks,
        percentage: taskPercentage
      },
      overall: {
        totalItems: combinedTotal,
        completedItems: combinedCompleted,
        percentage: overallPercentage
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to calculate summary', details: error.message });
  }
};
