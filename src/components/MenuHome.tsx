import React, { useState, useEffect } from 'react';
import { Play, Sparkles, Award, HelpCircle, Shield, Volume2, Coins, Flame, Calendar, RefreshCw, Trophy, Zap, ChevronRight, Settings, Info, Music, Star, Globe, Minus, Plus, Shuffle } from 'lucide-react';
import { motion } from 'motion/react';
import { Level, UserStats, GameSettings } from '../types';
import { storyLevels } from './LevelData';
import { audio } from './AudioEngine';
import { Language, TRANSLATIONS } from './Localization';

const LANGUAGES_LIST = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिंदी (Hindi)' },
  { code: 'ta', name: 'தமிழ் (Tamil)' },
  { code: 'ur', name: 'اردو (Urdu)' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ (Punjabi)' },
];

interface MenuHomeProps {
  stats: UserStats;
  settings: GameSettings;
  onUpdateSettings: (settings: GameSettings) => void;
  onSelectLevel: (level: Level, isEndless?: boolean, isDaily?: boolean) => void;
  onNavigateTo: (screen: 'home' | 'about' | 'help' | 'stats') => void;
}

export default function MenuHome({ stats, settings, onUpdateSettings, onSelectLevel, onNavigateTo }: MenuHomeProps) {
  const currentLang = (settings.language as Language) || 'en';
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS['en'];

  const [activeTab, setActiveTab] = useState<'worlds' | 'modes' | 'settings'>('worlds');
  const [selectedWorld, setSelectedWorld] = useState<number>(1);
  const [showDailySuccess, setShowDailySuccess] = useState(false);

  // Default to 1, or count of completed procedural levels + 1
  const [endlessLevelNumber, setEndlessLevelNumber] = useState<number>(() => {
    const completedProceduralCount = stats.completedLevels.filter(id => id.startsWith('procedural_')).length;
    return completedProceduralCount + 1;
  });

  // Auto-play ambient background music on load if volume > 0
  useEffect(() => {
    if (settings.musicVolume > 0) {
      audio.startMusic();
    } else {
      audio.stopMusic();
    }
  }, [settings.musicVolume]);

  const toggleSoundVolume = () => {
    const newVal = settings.soundVolume === 0 ? 0.5 : 0;
    audio.setSoundVolume(newVal);
    onUpdateSettings({ ...settings, soundVolume: newVal });
    audio.playSfx('button');
  };

  const toggleMusicVolume = () => {
    const newVal = settings.musicVolume === 0 ? 0.3 : 0;
    audio.setMusicVolume(newVal);
    onUpdateSettings({ ...settings, musicVolume: newVal });
    if (newVal > 0) {
      audio.startMusic();
    } else {
      audio.stopMusic();
    }
    audio.playSfx('button');
  };

  const selectStoryLevel = (lvl: Level) => {
    // Check if level is unlocked
    const isFirstOfWorld = lvl.id === 'w1_l1' || lvl.id === 'w2_l1' || lvl.id === 'w3_l1';
    
    // Unlocked if first level or if the previous level is in stats.completedLevels
    let isUnlocked = isFirstOfWorld;
    if (!isUnlocked) {
      // Find index of lvl in storyLevels
      const index = storyLevels.findIndex(l => l.id === lvl.id);
      if (index > 0) {
        const prevLevel = storyLevels[index - 1];
        isUnlocked = stats.completedLevels.includes(prevLevel.id);
      }
    }

    if (isUnlocked) {
      audio.playSfx('button');
      onSelectLevel(lvl, false, false);
    } else {
      audio.playSfx('failure');
    }
  };

  // Check if a level is unlocked
  const isLevelUnlocked = (lvl: Level) => {
    if (lvl.id === 'w1_l1') return true;
    const index = storyLevels.findIndex(l => l.id === lvl.id);
    if (index > 0) {
      const prevLevel = storyLevels[index - 1];
      return stats.completedLevels.includes(prevLevel.id);
    }
    // Also unlock first level of other worlds if player made progress
    if (lvl.id === 'w2_l1') return stats.completedLevels.includes('w1_l5');
    if (lvl.id === 'w3_l1') return stats.completedLevels.includes('w2_l5');
    return false;
  };

  const startDailyChallenge = () => {
    const todayStr = new Date().toISOString().split('T')[0];
    if (stats.lastDailyChallenge === todayStr) {
      setShowDailySuccess(true);
      setTimeout(() => setShowDailySuccess(false), 3000);
      audio.playSfx('failure');
      return;
    }

    // Build unique daily level deterministic based on day number
    const daySeed = new Date().getDate();
    // Use LevelData generators or load Level 3 World 2 as a base challenge
    const dailyBase = storyLevels[daySeed % storyLevels.length];
    const dailyLevel: Level = {
      ...dailyBase,
      id: `daily_${todayStr}`,
      name: `Daily Rift [${todayStr}]`,
      description: 'The timelines converge today. Resolve the paradox and unlock massive coins rewards!',
      parTime: dailyBase.parTime - 5, // Tighter timing
      parMoves: dailyBase.parMoves - 2,
    };
    
    audio.playSfx('button');
    onSelectLevel(dailyLevel, false, true);
  };

  const startEndlessMode = (difficulty: 'Easy' | 'Medium' | 'Hard') => {
    audio.playSfx('button');
    // Dynamically generate from our LevelData generator with selected level index
    import('./LevelData').then(({ generateProceduralLevel }) => {
      const endlessLvl = generateProceduralLevel(endlessLevelNumber, difficulty);
      onSelectLevel(endlessLvl, true, false);
    });
  };

  // Filter levels for the selected world
  const currentWorldLevels = storyLevels.filter(lvl => lvl.world === selectedWorld);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 font-sans text-slate-100 select-none">
      
      {/* Top Profile Strip */}
      <div id="profile_strip" className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-slate-900/60 backdrop-blur border border-slate-800 px-6 py-3 rounded-2xl shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <span className="font-mono font-black text-sm text-slate-950">ME</span>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-mono tracking-wider">{t.offlineStatus}</div>
            <div className="text-sm font-bold text-emerald-400 flex items-center gap-1.5">
              100% Client-Side Secure
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {/* Quick Language Dropdown */}
          <div className="flex items-center gap-1.5 bg-slate-950/60 px-3 py-1.5 rounded-xl border border-slate-800">
            <Globe className="text-cyan-400" size={14} />
            <select
              value={settings.language || 'en'}
              onChange={(e) => {
                onUpdateSettings({ ...settings, language: e.target.value });
                audio.playSfx('button');
              }}
              className="bg-transparent text-xs text-cyan-300 font-mono focus:outline-none cursor-pointer pr-1"
            >
              {LANGUAGES_LIST.map(lang => (
                <option key={lang.code} value={lang.code} className="bg-slate-900 text-slate-100">
                  {lang.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-sm bg-slate-950/60 px-3 py-1.5 rounded-xl border border-slate-800">
            <Coins className="text-yellow-500" size={16} />
            <span className="font-bold text-yellow-400">{stats.coins}</span>
          </div>
          <button
            onClick={() => onNavigateTo('stats')}
            className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-cyan-400 px-3 py-1.5 rounded-xl font-mono text-xs font-bold border border-cyan-500/10 cursor-pointer shadow-md transition-all"
          >
            <Trophy size={14} /> {t.profile}
          </button>
        </div>
      </div>

      {/* Title Logo Block */}
      <div id="hero_logo" className="text-center py-12 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-32 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4"
        >
          <div className="inline-flex gap-2 items-center px-4 py-1.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-xs rounded-full font-bold tracking-widest shadow shadow-cyan-400/5 uppercase">
            <Zap size={12} className="animate-pulse" /> Grid Quantum Mechanics
          </div>
          <h1 className="text-6xl font-extrabold tracking-tight font-mono text-transparent bg-clip-text bg-gradient-to-b from-cyan-300 via-blue-400 to-violet-500 filter drop-shadow-sm select-none">
            {t.title}
          </h1>
          <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed px-4">
            {t.subtitle}
          </p>
        </motion.div>
      </div>

      {/* Tabs Selector */}
      <div id="menu_tabs" className="flex justify-center border-b border-slate-800/80 mb-8 max-w-md mx-auto">
        <button
          onClick={() => { setActiveTab('worlds'); audio.playSfx('button'); }}
          className={`flex items-center gap-2 pb-3 px-6 text-sm font-bold font-mono transition-all border-b-2 cursor-pointer ${
            activeTab === 'worlds'
              ? 'border-cyan-400 text-cyan-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Play size={16} /> {t.storyMode}
        </button>
        <button
          onClick={() => { setActiveTab('modes'); audio.playSfx('button'); }}
          className={`flex items-center gap-2 pb-3 px-6 text-sm font-bold font-mono transition-all border-b-2 cursor-pointer ${
            activeTab === 'modes'
              ? 'border-violet-400 text-violet-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sparkles size={16} /> {t.quantumLabs}
        </button>
        <button
          onClick={() => { setActiveTab('settings'); audio.playSfx('button'); }}
          className={`flex items-center gap-2 pb-3 px-6 text-sm font-bold font-mono transition-all border-b-2 cursor-pointer ${
            activeTab === 'settings'
              ? 'border-slate-500 text-slate-300'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Settings size={16} /> {t.systemConfig}
        </button>
      </div>

      {/* Tab Panels */}
      <div id="tab_contents" className="min-h-[280px]">
        
        {/* WORLD STORY SELECT */}
        {activeTab === 'worlds' && (
          <div className="space-y-6">
            {/* Worlds Selector Header */}
            <div className="flex justify-center gap-3">
              {[1, 2, 3].map((worldIdx) => {
                const worldNames = ["Echo Basics", "Elemental Grid", "Dimensional Shift"];
                const isWorldUnlocked = worldIdx === 1 || stats.completedLevels.includes(worldIdx === 2 ? 'w1_l5' : 'w2_l5');
                
                return (
                  <button
                    key={worldIdx}
                    onClick={() => {
                      if (isWorldUnlocked) {
                        setSelectedWorld(worldIdx);
                        audio.playSfx('button');
                      } else {
                        audio.playSfx('failure');
                      }
                    }}
                    className={`flex-1 max-w-[200px] py-2.5 px-3 rounded-xl border font-mono text-xs font-bold transition-all text-center cursor-pointer ${
                      selectedWorld === worldIdx
                        ? 'bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-md shadow-cyan-400/5'
                        : isWorldUnlocked
                        ? 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                        : 'bg-slate-950/20 border-slate-900 text-slate-600 cursor-not-allowed'
                    }`}
                  >
                    World {worldIdx}
                    <div className="text-[9px] font-normal truncate opacity-80 mt-0.5">{worldNames[worldIdx - 1]}</div>
                  </button>
                );
              })}
            </div>

            {/* Level list of selected World */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {currentWorldLevels.map((lvl, index) => {
                const unlocked = isLevelUnlocked(lvl);
                const isCompleted = stats.completedLevels.includes(lvl.id);
                const starCount = stats.levelStars[lvl.id] || 0;

                return (
                  <div
                    key={lvl.id}
                    onClick={() => selectStoryLevel(lvl)}
                    className={`p-4 rounded-2xl border transition-all flex flex-col justify-between min-h-[140px] relative overflow-hidden cursor-pointer ${
                      unlocked
                        ? isCompleted
                          ? 'bg-cyan-950/15 border-cyan-500/30 hover:border-cyan-400 shadow-lg'
                          : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                        : 'bg-slate-950/40 border-slate-950/80 opacity-40 cursor-not-allowed'
                    }`}
                  >
                    {/* Level Number Index Label */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-slate-400 tracking-wider">LEVEL 0{index + 1}</span>
                      {unlocked ? (
                        isCompleted ? (
                          <span className="text-[9px] bg-emerald-950/50 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/20 font-mono">PASS</span>
                        ) : (
                          <span className="text-[9px] bg-cyan-950/40 text-cyan-400 px-1.5 py-0.5 rounded border border-cyan-500/10 font-mono">NEW</span>
                        )
                      ) : (
                        <span className="text-slate-500"><Shield size={12} /></span>
                      )}
                    </div>

                    <div className="my-2">
                      <h4 className="font-bold text-sm text-slate-200 truncate">{lvl.name}</h4>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">{lvl.difficulty}</p>
                    </div>

                    {/* Star Rating Render */}
                    <div className="flex items-center gap-0.5 pt-1 border-t border-slate-800/60 mt-1">
                      {[1, 2, 3].map((starNum) => (
                        <Star
                          key={starNum}
                          size={12}
                          className={`${
                            starNum <= starCount
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-slate-700 fill-transparent'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* QUANTUM LABS (DAILY / ENDLESS) */}
        {activeTab === 'modes' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Daily Challenge Card */}
            <div className="bg-gradient-to-br from-violet-950/10 to-slate-900/80 p-6 rounded-2xl border border-violet-500/20 shadow-xl space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-violet-500/5 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center gap-2">
                <div className="p-2.5 bg-violet-500/10 text-violet-400 rounded-xl border border-violet-500/20">
                  <Calendar size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-lg font-mono text-violet-400">Daily Converge</h3>
                  <p className="text-xs text-slate-400">Hand-curated temporal riddle reset every 24 hours</p>
                </div>
              </div>

              <div className="text-sm text-slate-300 leading-relaxed bg-slate-950/50 p-4 rounded-xl border border-slate-850">
                Complete today's challenge to receive a reward of <strong className="text-yellow-400 font-mono font-bold">+200 Coins</strong> and maintain your streak!
              </div>

              <button
                onClick={startDailyChallenge}
                className="w-full py-3 bg-violet-600 hover:bg-violet-700 text-white font-mono font-bold rounded-xl shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Zap size={16} /> Enter Daily Rift
              </button>

              {showDailySuccess && (
                <p className="text-center text-xs text-red-400 font-mono animate-bounce mt-2">
                  You have already resolved today's Echo! Come back tomorrow.
                </p>
              )}
            </div>

            {/* Endless AI Puzzle Mode Card */}
            <div className="bg-gradient-to-br from-cyan-950/10 to-slate-900/80 p-6 rounded-2xl border border-cyan-500/20 shadow-xl space-y-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
              
              {/* Header */}
              <div className="flex items-center justify-between gap-2 border-b border-cyan-500/10 pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2.5 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/20">
                    <RefreshCw size={20} className="animate-spin" style={{ animationDuration: '6s' }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg font-mono text-cyan-400">Endless AI Puzzles</h3>
                    <p className="text-xs text-slate-400">Infinite procedurally constructed chambers</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono bg-cyan-950/40 text-cyan-400 px-2.5 py-1 rounded-full border border-cyan-500/20">
                    INFINITE SEEDS
                  </span>
                </div>
              </div>

              {/* LEVEL/SEED SELECTION INTERACTIVE PANEL */}
              <div className="space-y-3 bg-slate-950/40 p-4 rounded-xl border border-slate-800/60">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono text-slate-400 block uppercase tracking-wider">
                    Chamber Seed / Level
                  </label>
                  <button 
                    onClick={() => {
                      audio.playSfx('button');
                      const randSeed = Math.floor(1 + Math.random() * 99999);
                      setEndlessLevelNumber(randSeed);
                    }}
                    className="text-[11px] font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-all"
                  >
                    <Shuffle size={12} /> Randomize
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      audio.playSfx('button');
                      setEndlessLevelNumber(prev => Math.max(1, prev - 1));
                    }}
                    className="p-2.5 bg-slate-900 border border-slate-800 hover:border-cyan-500/30 text-slate-400 hover:text-cyan-400 rounded-xl cursor-pointer transition-all active:scale-95"
                  >
                    <Minus size={16} />
                  </button>
                  
                  <input
                    type="number"
                    min="1"
                    max="999999"
                    value={endlessLevelNumber}
                    onChange={(e) => {
                      const val = Math.max(1, Math.min(999999, parseInt(e.target.value) || 1));
                      setEndlessLevelNumber(val);
                    }}
                    className="flex-grow text-center font-mono font-bold text-lg bg-slate-900 border border-slate-800 focus:border-cyan-500/50 outline-none text-cyan-300 py-1.5 rounded-xl"
                  />

                  <button
                    onClick={() => {
                      audio.playSfx('button');
                      setEndlessLevelNumber(prev => Math.min(999999, prev + 1));
                    }}
                    className="p-2.5 bg-slate-900 border border-slate-800 hover:border-cyan-500/30 text-slate-400 hover:text-cyan-400 rounded-xl cursor-pointer transition-all active:scale-95"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                {/* Preset shortcuts */}
                <div className="flex flex-wrap justify-between gap-1 pt-1">
                  {[1, 10, 50, 100, 1000, 9999].map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => {
                        audio.playSfx('button');
                        setEndlessLevelNumber(lvl);
                      }}
                      className={`text-[10px] font-mono px-2 py-1 rounded border transition-all ${
                        endlessLevelNumber === lvl 
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' 
                          : 'bg-slate-900/60 text-slate-500 border-slate-800 hover:text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      #{lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* LAUNCH SECTION */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-400 block uppercase tracking-wider text-center">
                  LAUNCH TO SEED #{endlessLevelNumber} WITH DIFFICULTY:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { diff: 'Easy', color: 'hover:border-emerald-500/30 hover:text-emerald-400' },
                    { diff: 'Medium', color: 'hover:border-cyan-500/30 hover:text-cyan-400' },
                    { diff: 'Hard', color: 'hover:border-red-500/30 hover:text-red-400' }
                  ].map(({ diff, color }) => (
                    <button
                      key={diff}
                      onClick={() => startEndlessMode(diff as any)}
                      className={`py-3 bg-slate-950/60 border border-slate-800 ${color} text-xs font-bold font-mono rounded-xl cursor-pointer transition-all active:scale-95`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-xs text-slate-500 font-mono text-center pt-2">
                *Uses adaptive algorithms to ensure layouts require a coordinated Echo solution.
              </p>
            </div>
          </div>
        )}

        {/* AUDIO MIXERS & SETTINGS */}
        {activeTab === 'settings' && (
          <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800 max-w-xl mx-auto space-y-6">
            <h3 className="font-bold text-lg font-mono text-slate-200 border-b border-slate-850 pb-2">Audio and Interface Parameters</h3>
            
            <div className="space-y-4">
              {/* SFX sound switcher */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-950 rounded-lg text-cyan-400 border border-slate-800">
                    <Volume2 size={16} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-200">{t.soundToggle}</h4>
                    <p className="text-xs text-slate-400">Toggles synthesized grid feedback and buzzer playbacks</p>
                  </div>
                </div>
                <button
                  onClick={toggleSoundVolume}
                  className={`w-14 h-7 rounded-full p-1 cursor-pointer transition-colors duration-200 ${
                    settings.soundVolume > 0 ? 'bg-cyan-500' : 'bg-slate-800'
                  }`}
                >
                  <div className={`bg-white w-5 h-5 rounded-full shadow-md transform duration-200 ${
                    settings.soundVolume > 0 ? 'translate-x-7' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* Ambient Music switcher */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-950 rounded-lg text-cyan-400 border border-slate-800">
                    <Music size={16} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-200">{t.musicToggle}</h4>
                    <p className="text-xs text-slate-400">Loop continuous minor harmonic drones synthesized via Web Audio</p>
                  </div>
                </div>
                <button
                  onClick={toggleMusicVolume}
                  className={`w-14 h-7 rounded-full p-1 cursor-pointer transition-colors duration-200 ${
                    settings.musicVolume > 0 ? 'bg-cyan-500' : 'bg-slate-800'
                  }`}
                >
                  <div className={`bg-white w-5 h-5 rounded-full shadow-md transform duration-200 ${
                    settings.musicVolume > 0 ? 'translate-x-7' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* Language Picker in Config */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-950 rounded-lg text-cyan-400 border border-slate-800">
                    <Globe size={16} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-200">{t.selectLanguage}</h4>
                    <p className="text-xs text-slate-400">Choose preferred localization profile</p>
                  </div>
                </div>
                <select
                  value={settings.language || 'en'}
                  onChange={(e) => {
                    onUpdateSettings({ ...settings, language: e.target.value });
                    audio.playSfx('button');
                  }}
                  className="bg-slate-950 text-xs text-cyan-300 font-mono px-3 py-2 rounded-xl border border-slate-800 focus:outline-none cursor-pointer"
                >
                  {LANGUAGES_LIST.map(lang => (
                    <option key={lang.code} value={lang.code}>
                      {lang.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Diagnostics system stats */}
            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-850 font-mono text-[10px] text-slate-500 space-y-1">
              <div>HOST SYSTEM: CLOUD RUN SANDBOX // OFFLINE SECURED</div>
              <div>WEB AUDIO BUFFER RATE: 44100 HZ</div>
              <div>FRAME SYNC: 60 FPS RENDER LOOP</div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Navigation Buttons */}
      <div id="footer_navigation" className="flex justify-center gap-4 mt-12 border-t border-slate-900 pt-6">
        <button
          onClick={() => { audio.playSfx('button'); onNavigateTo('help'); }}
          className="flex items-center gap-1.5 text-xs font-bold font-mono text-slate-400 hover:text-cyan-400 cursor-pointer transition-colors px-3 py-1 bg-slate-900/40 rounded-lg border border-slate-850 hover:border-cyan-500/20"
        >
          <HelpCircle size={14} /> {t.howToPlay}
        </button>
        <button
          onClick={() => { audio.playSfx('button'); onNavigateTo('about'); }}
          className="flex items-center gap-1.5 text-xs font-bold font-mono text-slate-400 hover:text-cyan-400 cursor-pointer transition-colors px-3 py-1 bg-slate-900/40 rounded-lg border border-slate-850 hover:border-cyan-500/20"
        >
          <Info size={14} /> {t.aboutPrivacy}
        </button>
      </div>

    </div>
  );
}
