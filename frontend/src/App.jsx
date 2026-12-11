import React, { useState, useEffect, useCallback } from 'react';
import { trackerApi } from './services/api';
import Header from './components/Header';
import StatsOverview from './components/StatsOverview';
import HabitList from './components/HabitList';
import HabitModal from './components/HabitModal';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';
import { AlertTriangle, CheckCircle, X } from 'lucide-react';

export default function App() {
  const [summary, setSummary] = useState(null);
  const [habits, setHabits] = useState([]);
  const [tasks, setTasks] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [togglingHabitId, setTogglingHabitId] = useState(null);
  const [togglingTaskId, setTogglingTaskId] = useState(null);

  const [taskFilters, setTaskFilters] = useState({
    status: 'all',
    priority: 'All',
  });

  const [habitModalOpen, setHabitModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [isSavingHabit, setIsSavingHabit] = useState(false);

  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isSavingTask, setIsSavingTask] = useState(false);

  const [banner, setBanner] = useState(null);

  const triggerBanner = (message, type = 'success') => {
    setBanner({ message, type });
    setTimeout(() => {
      setBanner((prev) => (prev && prev.message === message ? null : prev));
    }, 4000);
  };

  const fetchAllData = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    setIsRefreshing(true);
    try {
      const [summaryRes, habitsRes, tasksRes] = await Promise.all([
        trackerApi.getSummary(),
        trackerApi.getHabits(),
        trackerApi.getTasks(taskFilters),
      ]);
      setSummary(summaryRes);
      setHabits(habitsRes);
      setTasks(tasksRes);
    } catch (err) {
      triggerBanner(err.message || 'Failed to sync tracker data with backend', 'error');
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, [taskFilters]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  const handleFilterChange = async (key, value) => {
    const newFilters = { ...taskFilters, [key]: value };
    setTaskFilters(newFilters);
    try {
      const tasksRes = await trackerApi.getTasks(newFilters);
      setTasks(tasksRes);
    } catch (err) {
      triggerBanner(err.message || 'Failed to filter tasks', 'error');
    }
  };

  const handleToggleHabit = async (habitId) => {
    setTogglingHabitId(habitId);
    try {
      await trackerApi.toggleHabit(habitId);
      const [habitsRes, summaryRes] = await Promise.all([
        trackerApi.getHabits(),
        trackerApi.getSummary(),
      ]);
      setHabits(habitsRes);
      setSummary(summaryRes);
    } catch (err) {
      triggerBanner(err.message || 'Could not toggle habit completion', 'error');
    } finally {
      setTogglingHabitId(null);
    }
  };

  const handleSaveHabit = async (formData) => {
    setIsSavingHabit(true);
    try {
      if (editingHabit) {
        await trackerApi.updateHabit(editingHabit.id, formData);
        triggerBanner('Habit updated successfully');
      } else {
        await trackerApi.createHabit(formData);
        triggerBanner('New habit created');
      }
      setHabitModalOpen(false);
      setEditingHabit(null);
      fetchAllData(true);
    } catch (err) {
      triggerBanner(err.message || 'Error saving habit', 'error');
    } finally {
      setIsSavingHabit(false);
    }
  };

  const handleDeleteHabit = async (habitId) => {
    if (!window.confirm('Are you sure you want to delete this habit and all associated streak history?')) {
      return;
    }
    try {
      await trackerApi.deleteHabit(habitId);
      triggerBanner('Habit deleted');
      fetchAllData(true);
    } catch (err) {
      triggerBanner(err.message || 'Error deleting habit', 'error');
    }
  };

  const handleToggleTask = async (taskId) => {
    setTogglingTaskId(taskId);
    try {
      await trackerApi.toggleTask(taskId);
      const [tasksRes, summaryRes] = await Promise.all([
        trackerApi.getTasks(taskFilters),
        trackerApi.getSummary(),
      ]);
      setTasks(tasksRes);
      setSummary(summaryRes);
    } catch (err) {
      triggerBanner(err.message || 'Could not toggle task completion', 'error');
    } finally {
      setTogglingTaskId(null);
    }
  };

  const handleSaveTask = async (formData) => {
    setIsSavingTask(true);
    try {
      if (editingTask) {
        await trackerApi.updateTask(editingTask.id, formData);
        triggerBanner('Task updated successfully');
      } else {
        await trackerApi.createTask(formData);
        triggerBanner('New task added');
      }
      setTaskModalOpen(false);
      setEditingTask(null);
      fetchAllData(true);
    } catch (err) {
      triggerBanner(err.message || 'Error saving task', 'error');
    } finally {
      setIsSavingTask(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to permanently delete this task?')) {
      return;
    }
    try {
      await trackerApi.deleteTask(taskId);
      triggerBanner('Task removed');
      fetchAllData(true);
    } catch (err) {
      triggerBanner(err.message || 'Error deleting task', 'error');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#090d16] text-slate-100">
      <Header
        onRefresh={() => fetchAllData(false)}
        isRefreshing={isRefreshing}
      />

      {banner && (
        <div className="fixed bottom-6 right-6 z-50 animate-slideUp">
          <div
            className={`px-4 py-3 rounded-xl border flex items-center space-x-3 shadow-2xl backdrop-blur-md ${
              banner.type === 'error'
                ? 'bg-rose-950/90 border-rose-500/40 text-rose-200'
                : 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200'
            }`}
          >
            {banner.type === 'error' ? (
              <AlertTriangle className="w-4 h-4 text-rose-400 flex-shrink-0" />
            ) : (
              <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            )}
            <span className="text-xs font-semibold">{banner.message}</span>
            <button
              onClick={() => setBanner(null)}
              className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StatsOverview
          summary={summary}
          habits={habits}
          tasks={tasks}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <HabitList
            habits={habits}
            onToggleHabit={handleToggleHabit}
            onOpenCreateModal={() => {
              setEditingHabit(null);
              setHabitModalOpen(true);
            }}
            onOpenEditModal={(habit) => {
              setEditingHabit(habit);
              setHabitModalOpen(true);
            }}
            onDeleteHabit={handleDeleteHabit}
            loading={loading}
            togglingId={togglingHabitId}
          />

          <TaskList
            tasks={tasks}
            filters={taskFilters}
            onFilterChange={handleFilterChange}
            onToggleTask={handleToggleTask}
            onOpenCreateModal={() => {
              setEditingTask(null);
              setTaskModalOpen(true);
            }}
            onOpenEditModal={(task) => {
              setEditingTask(task);
              setTaskModalOpen(true);
            }}
            onDeleteTask={handleDeleteTask}
            loading={loading}
            togglingId={togglingTaskId}
          />
        </div>
      </main>

      <HabitModal
        isOpen={habitModalOpen}
        onClose={() => {
          setHabitModalOpen(false);
          setEditingHabit(null);
        }}
        onSubmit={handleSaveHabit}
        initialData={editingHabit}
        isSaving={isSavingHabit}
      />

      <TaskModal
        isOpen={taskModalOpen}
        onClose={() => {
          setTaskModalOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleSaveTask}
        initialData={editingTask}
        isSaving={isSavingTask}
      />
    </div>
  );
}
