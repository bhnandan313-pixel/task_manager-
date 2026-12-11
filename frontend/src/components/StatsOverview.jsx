import React from 'react';
import {
  Flame,
  CheckCircle2,
  ListTodo,
  TrendingUp,
  Zap,
  Trophy
} from 'lucide-react';
import { PerspectiveFlipCard } from '@/components/ui/card-14';

export default function StatsOverview({ summary, habits = [], tasks = [] }) {
  const overallPercent = summary?.overall?.percentage ?? 0;
  const habitPercent = summary?.habits?.percentage ?? 0;
  const taskPercent = summary?.tasks?.percentage ?? 0;

  const completedHabits = summary?.habits?.completed ?? 0;
  const totalHabits = summary?.habits?.total ?? 0;

  const completedTasks = summary?.tasks?.completed ?? 0;
  const totalTasks = summary?.tasks?.total ?? 0;

  const topStreakHabit = habits.length > 0
    ? [...habits].sort((a, b) => (b.streak || 0) - (a.streak || 0))[0]
    : null;

  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-8">
      <div className="md:col-span-12 lg:col-span-6 bg-gradient-to-br from-[#111726] to-[#0c121e] border border-slate-800/80 rounded-2xl p-6 shadow-xl relative overflow-hidden group">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-500/15 transition-all duration-700"></div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">Daily Completion Rate</h2>
              <p className="text-xs text-slate-400">Combined progress of habits & tasks</p>
            </div>
          </div>
          <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-300">
            {overallPercent}%
          </span>
        </div>

        <div className="w-full bg-slate-900/90 rounded-full h-3.5 p-0.5 border border-slate-800 mb-4">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 transition-all duration-700 ease-out shadow-lg shadow-indigo-500/30"
            style={{ width: `${Math.min(overallPercent, 100)}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/60">
          <span>
            Done: <strong className="text-slate-200">{summary?.overall?.completedItems ?? 0}</strong> of {summary?.overall?.totalItems ?? 0} items
          </span>
          <span className="flex items-center gap-1.5 text-indigo-300 font-medium">
            <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            {overallPercent === 100
              ? 'Flawless day!'
              : overallPercent >= 50
              ? 'Great momentum!'
              : 'Keep going!'}
          </span>
        </div>
      </div>

      <div className="md:col-span-4 lg:col-span-2 bg-[#111726] border border-slate-800/80 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700/80 transition-all shadow-lg">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Habits</span>
          <div className="p-1.5 rounded-md bg-emerald-500/10 text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        <div className="my-3">
          <div className="text-2xl font-bold text-white">
            {completedHabits} <span className="text-sm font-normal text-slate-400">/ {totalHabits}</span>
          </div>
          <div className="text-xs text-emerald-400 font-semibold mt-0.5">
            {habitPercent}% checked
          </div>
        </div>
        <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-emerald-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(habitPercent, 100)}%` }}
          />
        </div>
      </div>

      <div className="md:col-span-4 lg:col-span-2 bg-[#111726] border border-slate-800/80 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700/80 transition-all shadow-lg">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Tasks</span>
          <div className="p-1.5 rounded-md bg-indigo-500/10 text-indigo-400">
            <ListTodo className="w-4 h-4" />
          </div>
        </div>
        <div className="my-3">
          <div className="text-2xl font-bold text-white">
            {completedTasks} <span className="text-sm font-normal text-slate-400">/ {totalTasks}</span>
          </div>
          <div className="text-xs text-indigo-400 font-semibold mt-0.5">
            {taskPercent}% finished
          </div>
        </div>
        <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-indigo-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(taskPercent, 100)}%` }}
          />
        </div>
      </div>

      <PerspectiveFlipCard
        className="md:col-span-4 lg:col-span-2 shadow-lg"
        w="w-full"
        h="h-full min-h-[168px]"
        frontClassName="p-5 flex flex-col justify-between"
        backClassName="p-5 flex flex-col justify-between text-left items-stretch"
        front={
          <>
            <div className="flex items-center justify-between [transform:translateZ(20px)]">
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Best Streak</span>
              <div className="p-1.5 rounded-md bg-amber-500/10 text-amber-400">
                <Flame className="w-4 h-4 fill-amber-500" />
              </div>
            </div>
            <div className="my-3 [transform:translateZ(30px)]">
              <div className="text-2xl font-bold text-white flex items-baseline gap-1">
                {topStreakHabit ? topStreakHabit.streak : 0}
                <span className="text-xs font-medium text-amber-400">days</span>
              </div>
              <p className="text-xs text-slate-400 truncate mt-0.5" title={topStreakHabit?.title || 'None'}>
                {topStreakHabit ? topStreakHabit.title : 'No habits yet'}
              </p>
            </div>
            <div className="text-[11px] text-slate-400 flex items-center justify-between pt-1 border-t border-slate-800/80 [transform:translateZ(15px)]">
              <span>Longest:</span>
              <span className="font-bold text-slate-300">{topStreakHabit?.longestStreak ?? 0} d</span>
            </div>
          </>
        }
        back={
          <>
            <div className="flex items-center justify-between [transform:translateZ(25px)]">
              <span className="text-xs font-medium text-amber-400 uppercase tracking-wider">Streak Leader</span>
              <div className="p-1.5 rounded-md bg-amber-500/10 text-amber-400">
                <Trophy className="w-4 h-4" />
              </div>
            </div>
            <div className="my-2 [transform:translateZ(35px)]">
              <p className="text-sm font-semibold text-white truncate" title={topStreakHabit?.title || 'No habits yet'}>
                {topStreakHabit ? topStreakHabit.title : 'No habits yet'}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {topStreakHabit
                  ? topStreakHabit.isCompletedToday
                    ? 'Completed today'
                    : 'Pending today'
                  : 'Add a habit to start'}
              </p>
            </div>
            <div className="text-[11px] text-slate-400 flex items-center justify-between pt-1 border-t border-slate-800/80 [transform:translateZ(15px)]">
              <span>Record:</span>
              <span className="font-bold text-amber-400">{topStreakHabit?.longestStreak ?? 0} days</span>
            </div>
          </>
        }
      />
    </section>
  );
}
