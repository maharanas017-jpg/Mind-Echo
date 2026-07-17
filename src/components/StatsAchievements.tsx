import React from 'react';
import { Trophy, Coins, Award, Star, Clock, Sparkles, User, Palette, ArrowLeft, Check, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { UserStats, Achievement } from '../types';
import { audio } from './AudioEngine';

interface StatsAchievementsProps {
  stats: UserStats;
  onUpdateStats: (newStats: UserStats) => void;
  onBack: () => void;
}

const AVAILABLE_SKINS = [
  { id: 'cyan_core', name: 'Cyan Core', color: 'bg-cyan-500 shadow-cyan-500/50', cost: 0, description: 'The standard quantum lifeform core.' },
  { id: 'golden_spark', name: 'Golden Spark', color: 'bg-yellow-500 shadow-yellow-500/50', cost: 100, description: 'Glows with the solar resonance of gold.' },
  { id: 'emerald_matrix', name: 'Emerald Matrix', color: 'bg-emerald-500 shadow-emerald-500/50', cost: 200, description: 'Powered by digital matrix streams.' },
  { id: 'ruby_plasma', name: 'Ruby Plasma', color: 'bg-red-500 shadow-red-500/50', cost: 300, description: 'Pure high-temperature fusion energy.' },
  { id: 'purple_portal', name: 'Purple Portal', color: 'bg-violet-500 shadow-violet-500/50', cost: 500, description: 'Forged from portal dimensions.' },
];

const MASTER_ACHIEVEMENTS: Omit<Achievement, 'isUnlocked'>[] = [
  { id: 'first_echo', title: 'First Resonance', description: 'Complete World 1 Level 1', icon: 'Sparkles', rewardCoins: 50 },
  { id: 'box_pusher', title: 'Sokoban Disciple', description: 'Hold a pressure switch with a Box', icon: 'Award', rewardCoins: 100 },
  { id: 'portal_traveler', title: 'Quantum Leap', description: 'Traverse any portal ring', icon: 'Sparkles', rewardCoins: 100 },
  { id: 'laser_survivor', title: 'Laser Dodger', description: 'Redirect a security laser safely', icon: 'Trophy', rewardCoins: 150 },
  { id: 'gravity_master', title: 'Gravity Maestro', description: 'Flip gravity upside down', icon: 'Award', rewardCoins: 200 },
  { id: 'daily_champion', title: 'Daily Chronicler', description: 'Solve a Daily Challenge', icon: 'Trophy', rewardCoins: 250 },
  { id: 'endless_pioneer', title: 'Infinite Echo', description: 'Reach Level 10 in Endless Mode', icon: 'Sparkles', rewardCoins: 300 },
];

export default function StatsAchievements({ stats, onUpdateStats, onBack }: StatsAchievementsProps) {
  const selectSkin = (skinId: string) => {
    audio.playSfx('button');
    onUpdateStats({
      ...stats,
      activeSkin: skinId,
    });
  };

  const buySkin = (skinId: string, cost: number) => {
    if (stats.coins >= cost) {
      audio.playSfx('success');
      onUpdateStats({
        ...stats,
        coins: stats.coins - cost,
        unlockedSkins: [...stats.unlockedSkins, skinId],
        activeSkin: skinId,
      });
    } else {
      audio.playSfx('failure');
    }
  };

  // Compile achievements status
  const achievementsList = MASTER_ACHIEVEMENTS.map(ach => ({
    ...ach,
    isUnlocked: stats.achievements.includes(ach.id),
  }));

  // Calculate stats values
  const totalStars = Object.values(stats.levelStars).reduce((sum, s) => sum + s, 0);
  const totalCompleted = stats.completedLevels.length;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 text-slate-100 font-sans">
      <button
        onClick={onBack}
        id="btn_back_from_stats"
        className="flex items-center gap-2 px-4 py-2 mb-8 bg-slate-800 hover:bg-slate-700 text-cyan-400 rounded-lg border border-cyan-500/30 transition-all cursor-pointer shadow-lg"
      >
        <ArrowLeft size={18} />
        Back to Menu
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Stats Overview */}
        <div className="space-y-6 lg:col-span-1">
          <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <User className="text-cyan-400" size={24} />
              <h3 className="text-xl font-bold font-mono tracking-wide text-cyan-400">Player Profile</h3>
            </div>

            <div className="space-y-4">
              {/* Core Statistics */}
              <div className="flex justify-between items-center bg-slate-950/60 p-3 rounded-xl border border-slate-900">
                <span className="text-slate-400 text-sm">Completed Levels</span>
                <span className="font-mono font-bold text-lg text-cyan-300">{totalCompleted} / 15</span>
              </div>

              <div className="flex justify-between items-center bg-slate-950/60 p-3 rounded-xl border border-slate-900">
                <span className="text-slate-400 text-sm">Stars Earned</span>
                <span className="font-mono font-bold text-lg text-yellow-400 flex items-center gap-1">
                  <Star size={16} className="fill-yellow-400 text-yellow-400" />
                  {totalStars}
                </span>
              </div>

              <div className="flex justify-between items-center bg-slate-950/60 p-3 rounded-xl border border-slate-900">
                <span className="text-slate-400 text-sm">Chronos Coins</span>
                <span className="font-mono font-bold text-lg text-yellow-500 flex items-center gap-1">
                  <Coins size={16} />
                  {stats.coins}
                </span>
              </div>

              <div className="flex justify-between items-center bg-slate-950/60 p-3 rounded-xl border border-slate-900">
                <span className="text-slate-400 text-sm">Daily Streak</span>
                <span className="font-mono font-bold text-lg text-orange-400 flex items-center gap-1">
                  <Sparkles size={16} />
                  {stats.dailyStreak} days
                </span>
              </div>
            </div>
          </div>

          {/* Core Skins Cosmetics */}
          <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <Palette className="text-cyan-400" size={24} />
              <h3 className="text-xl font-bold font-mono text-cyan-400">Cosmic Core Skins</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Earn Chronos Coins by completing levels, beating par constraints, and unlocking milestones!
            </p>

            <div className="space-y-3">
              {AVAILABLE_SKINS.map((skin) => {
                const isUnlocked = stats.unlockedSkins.includes(skin.id);
                const isActive = stats.activeSkin === skin.id;

                return (
                  <div
                    key={skin.id}
                    className={`p-3 rounded-xl border transition-all ${
                      isActive
                        ? 'bg-cyan-950/20 border-cyan-500/50 shadow shadow-cyan-500/10'
                        : 'bg-slate-950/40 border-slate-850'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-6 h-6 rounded-full ${skin.color} animate-pulse shadow`} />
                        <div>
                          <h4 className="font-bold text-sm text-slate-200">{skin.name}</h4>
                          <p className="text-xs text-slate-400">{skin.description}</p>
                        </div>
                      </div>

                      {isActive ? (
                        <span className="text-xs font-mono text-cyan-400 font-semibold flex items-center gap-1 bg-cyan-950/40 px-2 py-1 rounded border border-cyan-500/20">
                          <Check size={12} /> Active
                        </span>
                      ) : isUnlocked ? (
                        <button
                          onClick={() => selectSkin(skin.id)}
                          className="text-xs bg-slate-800 hover:bg-slate-750 text-slate-300 font-mono font-semibold px-2.5 py-1 rounded transition-all cursor-pointer border border-slate-700"
                        >
                          Equip
                        </button>
                      ) : (
                        <button
                          onClick={() => buySkin(skin.id, skin.cost)}
                          disabled={stats.coins < skin.cost}
                          className={`text-xs flex items-center gap-1 font-mono font-bold px-2.5 py-1 rounded transition-all cursor-pointer border ${
                            stats.coins >= skin.cost
                              ? 'bg-yellow-500 hover:bg-yellow-600 text-slate-950 border-yellow-400'
                              : 'bg-slate-800 text-slate-500 border-slate-700 cursor-not-allowed'
                          }`}
                        >
                          <Lock size={10} /> {skin.cost}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Achievements Grid */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900/80 p-8 rounded-2xl border border-slate-800 shadow-xl">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
              <Trophy className="text-cyan-400" size={28} />
              <h2 className="text-2xl font-bold font-mono tracking-wide text-cyan-400">Achievements</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievementsList.map((ach) => (
                <div
                  key={ach.id}
                  className={`p-4 rounded-xl border transition-all flex gap-4 ${
                    ach.isUnlocked
                      ? 'bg-cyan-950/10 border-cyan-500/20 shadow-lg shadow-cyan-500/5'
                      : 'bg-slate-950/40 border-slate-900 opacity-60'
                  }`}
                >
                  <div className={`p-3 rounded-xl h-fit border ${
                    ach.isUnlocked
                      ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400 shadow shadow-cyan-500/10'
                      : 'bg-slate-900 border-slate-800 text-slate-600'
                  }`}>
                    {ach.icon === 'Trophy' ? <Trophy size={20} /> : ach.icon === 'Award' ? <Award size={20} /> : <Sparkles size={20} />}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className={`font-bold text-sm ${ach.isUnlocked ? 'text-slate-200' : 'text-slate-500'}`}>{ach.title}</h4>
                      {ach.isUnlocked && (
                        <span className="text-[10px] bg-emerald-950/40 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-mono font-semibold">
                          UNLOCKED
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{ach.description}</p>
                    <div className="flex items-center gap-1 text-yellow-500 text-xs font-mono pt-1">
                      <Coins size={12} />
                      <span>+{ach.rewardCoins} coins</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
