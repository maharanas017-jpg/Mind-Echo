/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Level, UserStats, GameSettings } from './types';
import MenuHome from './components/MenuHome';
import LevelBoard from './components/LevelBoard';
import HelpSection from './components/HelpSection';
import AboutPrivacy from './components/AboutPrivacy';
import StatsAchievements from './components/StatsAchievements';
import { audio } from './components/AudioEngine';
import AdBanner from './components/AdBanner';

const LOCAL_STATS_KEY = 'mindecho_stats_v1';
const LOCAL_SETTINGS_KEY = 'mindecho_settings_v1';

const DEFAULT_STATS: UserStats = {
  completedLevels: [],
  levelStars: {},
  levelBestTimes: {},
  levelBestMoves: {},
  coins: 0,
  unlockedWorlds: [1],
  achievements: [],
  unlockedSkins: ['cyan_core'],
  activeSkin: 'cyan_core',
  dailyStreak: 0,
  lastDailyChallenge: undefined,
};

const DEFAULT_SETTINGS: GameSettings = {
  soundVolume: 0.5,
  musicVolume: 0.3,
  vibration: true,
  highGraphics: true,
};

export default function App() {
  const [screen, setScreen] = useState<'home' | 'about' | 'help' | 'stats' | 'game'>('home');
  const [stats, setStats] = useState<UserStats>(DEFAULT_STATS);
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);
  const [activeLevel, setActiveLevel] = useState<Level | null>(null);
  const [isEndless, setIsEndless] = useState(false);
  const [isDaily, setIsDaily] = useState(false);

  // Load stats and settings on mount
  useEffect(() => {
    try {
      const savedStatsStr = localStorage.getItem(LOCAL_STATS_KEY);
      if (savedStatsStr) {
        setStats(JSON.parse(savedStatsStr));
      }

      const savedSettingsStr = localStorage.getItem(LOCAL_SETTINGS_KEY);
      if (savedSettingsStr) {
        const parsedSettings = JSON.parse(savedSettingsStr);
        setSettings(parsedSettings);
        // Sync with AudioEngine values
        audio.setSoundVolume(parsedSettings.soundVolume);
        audio.setMusicVolume(parsedSettings.musicVolume);
      } else {
        // Apply default values
        audio.setSoundVolume(DEFAULT_SETTINGS.soundVolume);
        audio.setMusicVolume(DEFAULT_SETTINGS.musicVolume);
      }
    } catch (e) {
      console.error('Error loading save files', e);
    }
  }, []);

  // Save stats helper
  const handleUpdateStats = (newStats: UserStats) => {
    setStats(newStats);
    localStorage.setItem(LOCAL_STATS_KEY, JSON.stringify(newStats));
  };

  // Save settings helper
  const handleUpdateSettings = (newSettings: GameSettings) => {
    setSettings(newSettings);
    localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify(newSettings));
  };

  const handleSelectLevel = (lvl: Level, endless = false, daily = false) => {
    setActiveLevel(lvl);
    setIsEndless(endless);
    setIsDaily(daily);
    setScreen('game');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between overflow-x-hidden relative">
      {/* Dynamic Grid Background Accent overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <main className="flex-grow z-10">
        <AnimatePresence mode="wait">
          {screen === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              <MenuHome
                stats={stats}
                settings={settings}
                onUpdateSettings={handleUpdateSettings}
                onSelectLevel={handleSelectLevel}
                onNavigateTo={(scr) => {
                  audio.playSfx('button');
                  setScreen(scr);
                }}
              />
            </motion.div>
          )}

          {screen === 'game' && activeLevel && (
            <motion.div
              key="game"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <LevelBoard
                level={activeLevel}
                stats={stats}
                activeSkin={stats.activeSkin}
                onUpdateStats={handleUpdateStats}
                isEndless={isEndless}
                isDaily={isDaily}
                onExit={() => {
                  audio.playSfx('button');
                  setActiveLevel(null);
                  setScreen('home');
                }}
                onPlayNextEndless={() => {
                  audio.playSfx('button');
                  if (activeLevel) {
                    const match = activeLevel.id.match(/^procedural_(\d+)$/);
                    if (match) {
                      const currentIndex = parseInt(match[1], 10);
                      const nextIndex = currentIndex + 1;
                      import('./components/LevelData').then(({ generateProceduralLevel }) => {
                        const nextLvl = generateProceduralLevel(nextIndex, activeLevel.difficulty as any);
                        setActiveLevel(nextLvl);
                      });
                    }
                  }
                }}
              />
            </motion.div>
          )}

          {screen === 'help' && (
            <motion.div
              key="help"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.15 }}
            >
              <HelpSection
                language={settings.language || 'en'}
                onBack={() => {
                  audio.playSfx('button');
                  setScreen('home');
                }}
              />
            </motion.div>
          )}

          {screen === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.15 }}
            >
              <AboutPrivacy
                language={settings.language || 'en'}
                onBack={() => {
                  audio.playSfx('button');
                  setScreen('home');
                }}
              />
            </motion.div>
          )}

          {screen === 'stats' && (
            <motion.div
              key="stats"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.15 }}
            >
              <StatsAchievements
                stats={stats}
                onUpdateStats={handleUpdateStats}
                onBack={() => {
                  audio.playSfx('button');
                  setScreen('home');
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {screen !== 'game' && <AdBanner />}

      {/* Cybernetic accent line */}
      <footer className="py-4 border-t border-slate-900/40 text-center text-slate-600 text-[10px] font-mono tracking-wider z-10 bg-slate-950/80 backdrop-blur-sm">
        MIND ECHO CORP PROTOCOL V2026.07 // ALL PARADOXES RESOLVED DETERMINISTICALLY.
      </footer>
    </div>
  );
}
