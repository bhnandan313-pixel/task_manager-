const { readData, writeData } = require('../db');
const { getTodayString, calculateStreaks } = require('../utils/streakCalculator');

exports.getHabits = (req, res) => {
  try {
    const targetDate = req.query.date || getTodayString();
    const data = readData();

    const enrichedHabits = data.habits.map((habit) => {
      const { currentStreak, longestStreak, isCompletedToday } = calculateStreaks(
        habit.completedDates || [],
        targetDate
      );
      return {
        ...habit,
        streak: currentStreak,
        longestStreak,
        isCompletedToday
      };
    });

    res.status(200).json(enrichedHabits);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve habits', details: error.message });
  }
};

exports.createHabit = (req, res) => {
  try {
    const { title, description = '', category = 'General', targetDaysPerWeek = 7 } = req.body;

    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: 'Habit title is required' });
    }

    const data = readData();
    const newHabit = {
      id: `habit_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      targetDaysPerWeek: Number(targetDaysPerWeek) || 7,
      completedDates: [],
      createdAt: new Date().toISOString()
    };

    data.habits.push(newHabit);
    writeData(data);

    const responseData = {
      ...newHabit,
      streak: 0,
      longestStreak: 0,
      isCompletedToday: false
    };

    res.status(201).json(responseData);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create habit', details: error.message });
  }
};

exports.updateHabit = (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category, targetDaysPerWeek } = req.body;

    const data = readData();
    const habitIndex = data.habits.findIndex((h) => h.id === id);

    if (habitIndex === -1) {
      return res.status(404).json({ error: `Habit with id '${id}' not found` });
    }

    if (title !== undefined) {
      if (typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({ error: 'Title cannot be empty' });
      }
      data.habits[habitIndex].title = title.trim();
    }

    if (description !== undefined) {
      data.habits[habitIndex].description = String(description).trim();
    }

    if (category !== undefined) {
      data.habits[habitIndex].category = String(category).trim();
    }

    if (targetDaysPerWeek !== undefined) {
      data.habits[habitIndex].targetDaysPerWeek = Number(targetDaysPerWeek) || 7;
    }

    writeData(data);

    const today = getTodayString();
    const streaks = calculateStreaks(data.habits[habitIndex].completedDates, today);

    res.status(200).json({
      ...data.habits[habitIndex],
      streak: streaks.currentStreak,
      longestStreak: streaks.longestStreak,
      isCompletedToday: streaks.isCompletedToday
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update habit', details: error.message });
  }
};

exports.toggleHabitCompletion = (req, res) => {
  try {
    const { id } = req.params;
    const targetDate = req.body.date || getTodayString();

    const data = readData();
    const habit = data.habits.find((h) => h.id === id);

    if (!habit) {
      return res.status(404).json({ error: `Habit with id '${id}' not found` });
    }

    if (!Array.isArray(habit.completedDates)) {
      habit.completedDates = [];
    }

    const index = habit.completedDates.indexOf(targetDate);
    let isCompleted = false;

    if (index > -1) {
      habit.completedDates.splice(index, 1);
      isCompleted = false;
    } else {
      habit.completedDates.push(targetDate);
      habit.completedDates.sort();
      isCompleted = true;
    }

    writeData(data);

    const streaks = calculateStreaks(habit.completedDates, targetDate);

    res.status(200).json({
      id: habit.id,
      isCompleted,
      date: targetDate,
      streak: streaks.currentStreak,
      longestStreak: streaks.longestStreak,
      completedDates: habit.completedDates
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to toggle habit', details: error.message });
  }
};

exports.deleteHabit = (req, res) => {
  try {
    const { id } = req.params;
    const data = readData();
    const initialLength = data.habits.length;

    data.habits = data.habits.filter((h) => h.id !== id);

    if (data.habits.length === initialLength) {
      return res.status(404).json({ error: `Habit with id '${id}' not found` });
    }

    writeData(data);
    res.status(200).json({ success: true, message: 'Habit deleted successfully', id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete habit', details: error.message });
  }
};
