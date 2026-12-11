const { readData, writeData } = require('../db');

exports.getTasks = (req, res) => {
  try {
    const { status, priority } = req.query;
    const data = readData();
    let filtered = [...data.tasks];

    if (status === 'completed') {
      filtered = filtered.filter((t) => t.isCompleted === true);
    } else if (status === 'pending') {
      filtered = filtered.filter((t) => t.isCompleted === false);
    }

    if (priority && ['High', 'Medium', 'Low'].includes(priority)) {
      filtered = filtered.filter((t) => t.priority === priority);
    }

    const priorityWeight = { High: 3, Medium: 2, Low: 1 };
    filtered.sort((a, b) => {
      if (a.isCompleted !== b.isCompleted) {
        return a.isCompleted ? 1 : -1;
      }
      const pDiff = (priorityWeight[b.priority] || 1) - (priorityWeight[a.priority] || 1);
      if (pDiff !== 0) return pDiff;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    res.status(200).json(filtered);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve tasks', details: error.message });
  }
};

exports.createTask = (req, res) => {
  try {
    const { title, description = '', priority = 'Medium', dueDate = null } = req.body;

    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: 'Task title is required' });
    }

    const normalizedPriority = ['High', 'Medium', 'Low'].includes(priority) ? priority : 'Medium';

    const data = readData();
    const newTask = {
      id: `task_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      title: title.trim(),
      description: description.trim(),
      priority: normalizedPriority,
      isCompleted: false,
      dueDate: dueDate || null,
      createdAt: new Date().toISOString(),
      completedAt: null
    };

    data.tasks.push(newTask);
    writeData(data);

    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create task', details: error.message });
  }
};

exports.updateTask = (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, priority, dueDate, isCompleted } = req.body;

    const data = readData();
    const taskIndex = data.tasks.findIndex((t) => t.id === id);

    if (taskIndex === -1) {
      return res.status(404).json({ error: `Task with id '${id}' not found` });
    }

    const task = data.tasks[taskIndex];

    if (title !== undefined) {
      if (typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({ error: 'Title cannot be empty' });
      }
      task.title = title.trim();
    }

    if (description !== undefined) {
      task.description = String(description).trim();
    }

    if (priority !== undefined) {
      if (['High', 'Medium', 'Low'].includes(priority)) {
        task.priority = priority;
      }
    }

    if (dueDate !== undefined) {
      task.dueDate = dueDate || null;
    }

    if (isCompleted !== undefined) {
      const boolVal = Boolean(isCompleted);
      task.isCompleted = boolVal;
      task.completedAt = boolVal ? (task.completedAt || new Date().toISOString()) : null;
    }

    writeData(data);
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update task', details: error.message });
  }
};

exports.toggleTaskCompletion = (req, res) => {
  try {
    const { id } = req.params;
    const data = readData();
    const task = data.tasks.find((t) => t.id === id);

    if (!task) {
      return res.status(404).json({ error: `Task with id '${id}' not found` });
    }

    task.isCompleted = !task.isCompleted;
    task.completedAt = task.isCompleted ? new Date().toISOString() : null;

    writeData(data);
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ error: 'Failed to toggle task completion', details: error.message });
  }
};

exports.deleteTask = (req, res) => {
  try {
    const { id } = req.params;
    const data = readData();
    const initialLength = data.tasks.length;

    data.tasks = data.tasks.filter((t) => t.id !== id);

    if (data.tasks.length === initialLength) {
      return res.status(404).json({ error: `Task with id '${id}' not found` });
    }

    writeData(data);
    res.status(200).json({ success: true, message: 'Task deleted successfully', id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete task', details: error.message });
  }
};
