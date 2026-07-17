export interface Position {
  x: number;
  y: number;
}

export type Direction = 'up' | 'down' | 'left' | 'right';

export type CellType =
  | 'floor'
  | 'wall'
  | 'goal'
  | 'switch'       // Pressure plate (must be held down)
  | 'toggle'       // permanent toggle (steps on it once to flip state)
  | 'door'         // locked door (opens when switch is active or key is used)
  | 'portal'       // teleportation portal
  | 'color_gate'   // red or blue gate (solid if inactive, open if active)
  | 'color_switch' // steps on it to swap active color (Red <-> Blue)
  | 'laser_emitter'
  | 'laser_receiver'
  | 'teleport'     // passive portal
  | 'gravity_pad'  // changes gravity direction
  | 'rotator'      // rotates the level
  | 'reveal_plate' // reveals hidden paths when occupied
  | 'hazard';      // spikes or deadly tiles

export interface Cell {
  type: CellType;
  id: string;
  color?: 'red' | 'blue' | 'none'; // used for color gates, color switches
  direction?: Direction; // used for laser emitters, receivers, gravity pads, rotators
  targetId?: string; // e.g., door opened by switch with matching targetId, or linked portal ID
  isOpen?: boolean; // doors, color gates
  isActive?: boolean; // switches, receivers
  isRevealed?: boolean; // hidden paths
}

export type EntityType = 'player' | 'echo' | 'box' | 'mirror_box' | 'key';

export interface Entity {
  id: string;
  type: EntityType;
  x: number;
  y: number;
  color?: 'red' | 'blue' | 'none'; // for boxes or keys
  direction?: Direction; // for mirror boxes to know which way they reflect
  isCollected?: boolean; // for keys
}

export interface PlayerAction {
  timeMs: number;
  type: 'move' | 'rotate_mirror';
  direction?: Direction;
  entityId?: string; // if rotating a specific mirror
  dx?: number;
  dy?: number;
}

export interface GameSettings {
  soundVolume: number;
  musicVolume: number;
  vibration: boolean;
  highGraphics: boolean;
  language?: string;
}

export interface Level {
  id: string;
  name: string;
  description: string;
  width: number;
  height: number;
  grid: Cell[][];
  entities: Entity[];
  world: number;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert';
  parTime: number; // in seconds
  parMoves: number;
  gravity?: Direction;
  isMirrorWorld?: boolean; // if true, there's a mirror avatar repeating opposite moves!
  hint?: string;
}

export interface UserStats {
  completedLevels: string[]; // completed level IDs
  levelStars: Record<string, number>; // levelId -> stars (1-3)
  levelBestTimes: Record<string, number>; // levelId -> time in ms
  levelBestMoves: Record<string, number>; // levelId -> moves count
  coins: number;
  unlockedWorlds: number[];
  achievements: string[];
  unlockedSkins: string[];
  activeSkin: string;
  dailyStreak: number;
  lastDailyChallenge?: string; // YYYY-MM-DD
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  rewardCoins: number;
  isUnlocked: boolean;
}
