import React from 'react';
import {
  ListTodo,
  Plus,
  CheckCircle2,
  Circle,
  Pencil,
  Trash2,
  Calendar,
  Filter
} from 'lucide-react';

export default function TaskList({
  tasks,
  filters,
  onFilterChange,
  onToggleTask,
  onOpenCreateModal,
  onOpenEditModal,
  onDeleteTask,
  loading,
  togglingId
}) {
  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'High':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
            High
          </span>
        );
      case 'Medium':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            Medium
          </span>
        );
      case 'Low':
      default:
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-500/15 text-sky-400 border border-sky-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
            Low
          </span>
        );
    }
  };

  return (
    <div className="bg-[#111726] border border-slate-800/80 rounded-2xl p-6 shadow-xl flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 mb-5 border-b border-slate-800/80 gap-3">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <ListTodo className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              Tasks & To-Dos
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                {tasks.length}
              </span>
            </h2>
            <p className="text-xs text-slate-400">Prioritized action items and deadlines</p>
          </div>
        </div>

        <button
          onClick={onOpenCreateModal}
          className="inline-flex items-center justify-center space-x-1.5 bg-indigo-600 hover:bg-indigo-500 text-white px-3.5 py-2 rounded-xl text-xs font-semibold shadow-md shadow-indigo-600/20 transition active:scale-95 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Task</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800/50 text-xs">
        <div className="flex items-center space-x-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
          {['all', 'pending', 'completed'].map((status) => (
            <button
              key={status}
              onClick={() => onFilterChange('status', status)}
              className={`px-3 py-1.5 rounded-lg font-medium capitalize transition ${
                filters.status === status
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-2">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={filters.priority}
            onChange={(e) => onFilterChange('priority', e.target.value)}
            className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-indigo-500 transition"
          >
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      <div className="space-y-3.5 flex-1 overflow-y-auto pr-1">
        {loading && tasks.length === 0 ? (
          <div className="py-12 text-center text-slate-400 space-y-2">
            <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs">Loading tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="py-14 text-center border-2 border-dashed border-slate-800 rounded-xl px-4">
            <CheckCircle2 className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-300">No tasks match your filter</p>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Plan ahead and stay focused by adding a clear action item.
            </p>
            <button
              onClick={onOpenCreateModal}
              className="inline-flex items-center space-x-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-semibold"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create new task</span>
            </button>
          </div>
        ) : (
          tasks.map((task) => {
            const isDone = Boolean(task.isCompleted);
            const isToggling = togglingId === task.id;

            return (
              <div
                key={task.id}
                className={`group relative p-4 rounded-xl border transition-all duration-200 flex items-center justify-between ${
                  isDone
                    ? 'bg-slate-900/80 border-slate-800 opacity-75 hover:opacity-100'
                    : 'bg-[#141b2d] border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center space-x-3.5 min-w-0 flex-1 mr-3">
                  <button
                    type="button"
                    onClick={() => onToggleTask(task.id)}
                    disabled={isToggling}
                    title={isDone ? 'Mark as incomplete' : 'Mark as complete'}
                    className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all flex-shrink-0 ${
                      isDone
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'border-2 border-slate-600 hover:border-indigo-400 text-transparent hover:text-indigo-400/50'
                    } ${isToggling ? 'opacity-50 animate-pulse' : 'active:scale-90'}`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Circle className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className={`text-sm font-semibold truncate transition-colors ${
                        isDone ? 'text-slate-400 line-through decoration-slate-500' : 'text-white'
                      }`}>
                        {task.title}
                      </h3>
                      {getPriorityBadge(task.priority)}
                    </div>
                    
                    {task.description && (
                      <p className={`text-xs truncate mt-0.5 ${
                        isDone ? 'text-slate-500 line-through' : 'text-slate-400'
                      }`}>
                        {task.description}
                      </p>
                    )}

                    {task.dueDate && (
                      <div className="flex items-center space-x-1.5 mt-1 text-[11px] text-slate-400">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        <span>Due: {task.dueDate}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-1 opacity-80 group-hover:opacity-100 transition-opacity flex-shrink-0">
                  <button
                    onClick={() => onOpenEditModal(task)}
                    title="Edit Task"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onDeleteTask(task.id)}
                    title="Delete Task"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
