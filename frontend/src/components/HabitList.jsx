import React from 'react';
import {
  Flame,
  Plus,
  Check,
  Pencil,
  Trash2,
  Tag,
  CalendarCheck2
} from 'lucide-react';

export default function HabitList({
  habits,
  onToggleHabit,
  onOpenCreateModal,
  onOpenEditModal,
  onDeleteHabit,
  loading,
  togglingId
}) {
  return (
    <div className="bg-[#111726] border border-slate-800/80 rounded-2xl p-6 shadow-xl flex flex-col h-full">
      <div className="flex items-center justify-between pb-5 mb-5 border-b border-slate-800/80">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Flame className="w-5 h-5 fill-amber-400/20 stroke-amber-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              Daily Habits
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                {habits.length}
              </span>
            </h2>
            <p className="text-xs text-slate-400">Streak counters & daily commitment</p>
          </div>
        </div>

        <button
          onClick={onOpenCreateModal}
          className="inline-flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-500 text-white px-3.5 py-2 rounded-xl text-xs font-semibold shadow-md shadow-indigo-600/20 transition active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>New Habit</span>
        </button>
      </div>

      <div className="space-y-3.5 flex-1 overflow-y-auto pr-1">
        {loading && habits.length === 0 ? (
          <div className="py-12 text-center text-slate-400 space-y-2">
            <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs">Loading habits...</p>
          </div>
        ) : habits.length === 0 ? (
          <div className="py-14 text-center border-2 border-dashed border-slate-800 rounded-xl px-4">
            <CalendarCheck2 className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-300">No habits tracked yet</p>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Create a positive ritual to begin building up streaks.
            </p>
            <button
              onClick={onOpenCreateModal}
              className="inline-flex items-center space-x-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-semibold"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create your first habit</span>
            </button>
          </div>
        ) : (
          habits.map((habit) => {
            const isDoneToday = Boolean(habit.isCompletedToday);
            const isToggling = togglingId === habit.id;

            return (
              <div
                key={habit.id}
                className={`group relative p-4 rounded-xl border transition-all duration-200 flex items-center justify-between ${
                  isDoneToday
                    ? 'bg-slate-900/80 border-emerald-500/30 hover:border-emerald-500/50'
                    : 'bg-[#141b2d] border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center space-x-3.5 min-w-0 flex-1 mr-3">
                  <button
                    type="button"
                    onClick={() => onToggleHabit(habit.id)}
                    disabled={isToggling}
                    title={isDoneToday ? 'Mark as incomplete today' : 'Mark as complete today'}
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all flex-shrink-0 ${
                      isDoneToday
                        ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30 scale-100'
                        : 'bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-400 hover:text-white'
                    } ${isToggling ? 'opacity-50 animate-pulse' : 'active:scale-90'}`}
                  >
                    <Check className={`w-5 h-5 stroke-[2.6] transition-transform ${isDoneToday ? 'scale-100' : 'scale-75 opacity-40'}`} />
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className={`text-sm font-semibold truncate transition-colors ${
                        isDoneToday ? 'text-slate-200 line-through decoration-slate-500' : 'text-white'
                      }`}>
                        {habit.title}
                      </h3>
                      {habit.category && (
                        <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700/60 flex-shrink-0">
                          <Tag className="w-2.5 h-2.5 text-indigo-400" />
                          {habit.category}
                        </span>
                      )}
                    </div>
                    {habit.description && (
                      <p className="text-xs text-slate-400 truncate mt-0.5">
                        {habit.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-3 flex-shrink-0">
                  <div
                    className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border ${
                      (habit.streak || 0) > 0
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        : 'bg-slate-800/80 text-slate-400 border-slate-700/60'
                    }`}
                    title={`Current streak: ${habit.streak || 0} days | Longest: ${habit.longestStreak || 0} days`}
                  >
                    <Flame className={`w-3.5 h-3.5 ${(habit.streak || 0) > 0 ? 'fill-amber-400 text-amber-400 animate-pulse' : 'text-slate-500'}`} />
                    <span>{habit.streak || 0}</span>
                    <span className="hidden xl:inline text-[10px] font-normal text-slate-400">
                      (max {habit.longestStreak || 0})
                    </span>
                  </div>

                  <div className="flex items-center space-x-1 opacity-80 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => onOpenEditModal(habit)}
                      title="Edit Habit"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteHabit(habit.id)}
                      title="Delete Habit"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
