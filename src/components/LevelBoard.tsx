import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, RefreshCw, HelpCircle, ArrowUp, ArrowDown, ArrowLeft as ArrowLeftIcon, ArrowRight, Play, Volume2, Award, Star, Clock, Sparkles, Trophy } from 'lucide-react';
import { Level, Cell, Entity, Position, Direction, PlayerAction, UserStats } from '../types';
import { audio } from './AudioEngine';

interface LevelBoardProps {
  level: Level;
  stats: UserStats;
  activeSkin: string;
  onUpdateStats: (newStats: UserStats) => void;
  onExit: () => void;
  isEndless?: boolean;
  isDaily?: boolean;
  onPlayNextEndless?: () => void;
}

interface Particle {
  id: string;
  x: number;
  y: number;
  color: string;
  vx: number;
  vy: number;
  alpha: number;
}

export default function LevelBoard({ level, stats, activeSkin, onUpdateStats, onExit, isEndless, isDaily, onPlayNextEndless }: LevelBoardProps) {
  // Current state of grid and entities for this playthrough
  const [grid, setGrid] = useState<Cell[][]>([]);
  const [entities, setEntities] = useState<Entity[]>([]);
  const [gravity, setGravity] = useState<Direction>('down');
  const [globalColor, setGlobalColor] = useState<'red' | 'blue'>('red'); // active open gates color

  // Game tracking state
  const [levelTime, setLevelTime] = useState<number>(0); // in ms
  const [movesCount, setMovesCount] = useState<number>(0);
  const [isWon, setIsWon] = useState<boolean>(false);
  const [isDead, setIsDead] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);

  // Time / Echo state
  const [playerHistory, setPlayerHistory] = useState<PlayerAction[]>([]);
  const [echoSpawned, setEchoSpawned] = useState<boolean>(false);
  const [echoIndex, setEchoIndex] = useState<number>(0);
  const [echoPosition, setEchoPosition] = useState<Position | null>(null);

  // Ref tracking for live values in tickers
  const stateRef = useRef({
    grid: [] as Cell[][],
    entities: [] as Entity[],
    playerHistory: [] as PlayerAction[],
    echoSpawned: false,
    echoPosition: null as Position | null,
    echoIndex: 0,
    gravity: 'down' as Direction,
    globalColor: 'red' as 'red' | 'blue',
    levelTime: 0,
    isWon: false,
    isDead: false,
    playerStart: { x: 1, y: 1 } as Position,
    collectedKeysCount: 0,
  });

  // UI particles list
  const [particles, setParticles] = useState<Particle[]>([]);

  // Touch coordinates for swipe controls
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    const threshold = 35; // px swipe minimum distance
    if (Math.abs(dx) > Math.abs(dy)) {
      if (Math.abs(dx) > threshold) {
        if (dx > 0) {
          movePlayer(1, 0, 'right');
        } else {
          movePlayer(-1, 0, 'left');
        }
      }
    } else {
      if (Math.abs(dy) > threshold) {
        if (dy > 0) {
          movePlayer(0, 1, 'down');
        } else {
          movePlayer(0, -1, 'up');
        }
      }
    }
  };

  const handleCellClick = (x: number, y: number) => {
    if (isWon || isDead) return;
    const player = entities.find(e => e.type === 'player');
    if (!player) return;

    const dx = x - player.x;
    const dy = y - player.y;

    if (Math.abs(dx) === 1 && dy === 0) {
      movePlayer(dx, 0, dx > 0 ? 'right' : 'left');
    } else if (Math.abs(dy) === 1 && dx === 0) {
      movePlayer(0, dy, dy > 0 ? 'down' : 'up');
    }
  };

  // Initialize and Reset Level
  const initLevel = () => {
    // Deep clone grid
    const freshGrid = level.grid.map(row => row.map(cell => ({ ...cell })));
    // Deep clone entities
    const freshEntities = level.entities.map(ent => ({ ...ent }));

    // Find player start
    const pEnt = freshEntities.find(e => e.type === 'player');
    const playerStartPos = pEnt ? { x: pEnt.x, y: pEnt.y } : { x: 1, y: 1 };

    setGrid(freshGrid);
    setEntities(freshEntities);
    setGravity(level.gravity || 'down');
    setGlobalColor('red');
    setLevelTime(0);
    setMovesCount(0);
    setIsWon(false);
    setIsDead(false);
    setPlayerHistory([]);
    setEchoSpawned(false);
    setEchoIndex(0);
    setEchoPosition(null);

    stateRef.current = {
      grid: freshGrid,
      entities: freshEntities,
      playerHistory: [],
      echoSpawned: false,
      echoPosition: null,
      echoIndex: 0,
      gravity: level.gravity || 'down',
      globalColor: 'red',
      levelTime: 0,
      isWon: false,
      isDead: false,
      playerStart: playerStartPos,
      collectedKeysCount: 0,
    };

    // Cast initial lasers
    recalculateLasers(freshGrid, freshEntities);
    audio.playSfx('button');
  };

  useEffect(() => {
    initLevel();
  }, [level]);

  // Handle particle logic
  useEffect(() => {
    const particleTimer = setInterval(() => {
      setParticles(prev =>
        prev
          .map(p => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            alpha: p.alpha - 0.05,
          }))
          .filter(p => p.alpha > 0)
      );
    }, 40);
    return () => clearInterval(particleTimer);
  }, []);

  const spawnParticles = (x: number, y: number, color: string, count = 8) => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.05 + Math.random() * 0.15;
      newParticles.push({
        id: Math.random().toString(),
        x: x + 0.5,
        y: y + 0.5,
        color,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1.0,
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
  };

  // Main time loop (elapsed time tracker)
  useEffect(() => {
    let lastTime = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      if (stateRef.current.isWon || stateRef.current.isDead) return;

      const delta = now - lastTime;
      lastTime = now;

      const newTime = stateRef.current.levelTime + delta;
      stateRef.current.levelTime = newTime;
      setLevelTime(newTime);

      // Handle Echo spawn logic
      if (!stateRef.current.echoSpawned && newTime >= 5000) {
        stateRef.current.echoSpawned = true;
        setEchoSpawned(true);
        // Spawn Echo at player start position
        const echoPos = stateRef.current.playerStart;
        stateRef.current.echoPosition = echoPos;
        setEchoPosition(echoPos);
        audio.playSfx('echo');
        spawnParticles(echoPos.x, echoPos.y, '#c084fc', 12);
      }

      // Handle Echo execution of recorded history
      if (stateRef.current.echoSpawned && stateRef.current.echoPosition) {
        const history = stateRef.current.playerHistory;
        const currentIdx = stateRef.current.echoIndex;

        if (currentIdx < history.length) {
          const action = history[currentIdx];
          // If the action's scheduled playback time has arrived
          if (newTime >= action.timeMs + 5000) {
            executeEchoAction(action);
            stateRef.current.echoIndex = currentIdx + 1;
            setEchoIndex(currentIdx + 1);
          }
        }
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Recalculate Laser Beams across the grid
  const recalculateLasers = (currentGrid: Cell[][], currentEntities: Entity[]) => {
    // 1. Reset all receivers to inactive and clear old lasers
    const height = currentGrid.length;
    const width = currentGrid[0].length;
    
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (currentGrid[y][x].type === 'laser_receiver') {
          currentGrid[y][x].isActive = false;
        }
        // If door was connected to laser receiver, close it temporarily
        if (currentGrid[y][x].type === 'door' && currentGrid[y][x].targetId?.includes('receiver')) {
          currentGrid[y][x].isOpen = false;
        }
      }
    }

    // 2. Cast lasers from emitters
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const emitter = currentGrid[y][x];
        if (emitter.type === 'laser_emitter') {
          let dir = emitter.direction || 'down';
          let cx = x;
          let cy = y;

          // Trace laser path
          while (true) {
            if (dir === 'left') cx--;
            else if (dir === 'right') cx++;
            else if (dir === 'up') cy--;
            else if (dir === 'down') cy++;

            // Out of bounds?
            if (cx < 0 || cy < 0 || cx >= width || cy >= height) break;

            const targetCell = currentGrid[cy][cx];

            // 1. Check if laser hit an actor (Player, Echo, Mirror Avatar)
            const playerEnt = currentEntities.find(e => e.type === 'player' && e.x === cx && e.y === cy);
            const mirrorEnt = currentEntities.find(e => e.type === 'mirror_box' && e.x === cx && e.y === cy);
            const boxEnt = currentEntities.find(e => e.type === 'box' && e.x === cx && e.y === cy);
            
            // Check if player or echo is in this beam
            const isEchoOnCell = stateRef.current.echoSpawned && stateRef.current.echoPosition && stateRef.current.echoPosition.x === cx && stateRef.current.echoPosition.y === cy;
            const isMirrorAvatarOnCell = level.isMirrorWorld && getMirrorPosition(playerEnt || { x: -1, y: -1 } as any).x === cx && getMirrorPosition(playerEnt || { x: -1, y: -1 } as any).y === cy;

            if (playerEnt && playerEnt.type === 'player') {
              triggerVaporization(cx, cy, 'Player');
              break;
            }
            if (isEchoOnCell) {
              triggerVaporization(cx, cy, 'Echo');
              break;
            }

            // 2. Mirror reflection logic
            if (mirrorEnt && mirrorEnt.type === 'mirror_box') {
              const mirrorDir = mirrorEnt.direction || 'up';
              // Reflect logic:
              // up = / diagonal (bottom-left to top-right)
              // right = \ diagonal (top-left to bottom-right)
              let newDir: Direction | null = null;
              if (mirrorDir === 'up') {
                if (dir === 'right') newDir = 'up';
                else if (dir === 'down') newDir = 'left';
                else if (dir === 'left') newDir = 'down';
                else if (dir === 'up') newDir = 'right';
              } else {
                // mirrorDir === 'right' / down
                if (dir === 'right') newDir = 'down';
                else if (dir === 'up') newDir = 'left';
                else if (dir === 'left') newDir = 'up';
                else if (dir === 'down') newDir = 'right';
              }

              if (newDir) {
                dir = newDir;
                continue; // continue tracing in new direction
              }
              break;
            }

            // 3. Stop on walls/doors/boxes
            if (targetCell.type === 'wall' || (targetCell.type === 'door' && !targetCell.isOpen) || boxEnt) {
              break;
            }

            // 4. Hit receiver
            if (targetCell.type === 'laser_receiver') {
              targetCell.isActive = true;
              // Open target door
              if (targetCell.targetId) {
                openConnectedDoor(targetCell.targetId, currentGrid);
              }
              break;
            }
          }
        }
      }
    }

    setGrid([...currentGrid.map(row => [...row])]);
  };

  const getMirrorPosition = (p: Position): Position => {
    const W = level.width;
    return {
      x: (W - 1) - p.x,
      y: p.y,
    };
  };

  const triggerVaporization = (x: number, y: number, name: string) => {
    if (stateRef.current.isDead) return;
    stateRef.current.isDead = true;
    setIsDead(true);
    audio.playSfx('failure');
    spawnParticles(x, y, '#ef4444', 20);
    // Auto reset after 1.5s
    setTimeout(() => {
      initLevel();
    }, 1500);
  };

  const openConnectedDoor = (doorId: string, currentGrid: Cell[][]) => {
    for (let y = 0; y < currentGrid.length; y++) {
      for (let x = 0; x < currentGrid[0].length; x++) {
        if (currentGrid[y][x].id === doorId && currentGrid[y][x].type === 'door') {
          if (!currentGrid[y][x].isOpen) {
            currentGrid[y][x].isOpen = true;
            audio.playSfx('door');
            spawnParticles(x, y, '#22d3ee', 4);
          }
        }
      }
    }
  };

  const closeConnectedDoor = (doorId: string, currentGrid: Cell[][]) => {
    for (let y = 0; y < currentGrid.length; y++) {
      for (let x = 0; x < currentGrid[0].length; x++) {
        if (currentGrid[y][x].id === doorId && currentGrid[y][x].type === 'door') {
          if (currentGrid[y][x].isOpen) {
            currentGrid[y][x].isOpen = false;
            audio.playSfx('door');
          }
        }
      }
    }
  };

  // Switch/Plate toggles
  const updatePressurePlates = (currentGrid: Cell[][], currentEntities: Entity[]) => {
    const height = currentGrid.length;
    const width = currentGrid[0].length;

    // Build lists of occupied cells
    const occupied = new Set<string>();

    currentEntities.forEach(ent => {
      if (ent.type !== 'key') {
        occupied.add(`${ent.x},${ent.y}`);
      }
    });

    if (stateRef.current.echoSpawned && stateRef.current.echoPosition) {
      occupied.add(`${stateRef.current.echoPosition.x},${stateRef.current.echoPosition.y}`);
    }

    if (level.isMirrorWorld) {
      const p = currentEntities.find(e => e.type === 'player');
      if (p) {
        const mirrorPos = getMirrorPosition(p);
        occupied.add(`${mirrorPos.x},${mirrorPos.y}`);
      }
    }

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const cell = currentGrid[y][x];
        if (cell.type === 'switch') {
          const isOccupied = occupied.has(`${x},${y}`);
          if (isOccupied && !cell.isActive) {
            cell.isActive = true;
            audio.playSfx('switch');
            spawnParticles(x, y, '#eab308', 6);
            if (cell.targetId) openConnectedDoor(cell.targetId, currentGrid);
          } else if (!isOccupied && cell.isActive) {
            cell.isActive = false;
            audio.playSfx('switch');
            if (cell.targetId) closeConnectedDoor(cell.targetId, currentGrid);
          }
        }
      }
    }
  };

  // Perform a full sliding pass for box physics (gravity fall)
  const applyGravityToBoxes = (currentGrid: Cell[][], currentEntities: Entity[]) => {
    const gDir = stateRef.current.gravity;
    let dx = 0;
    let dy = 0;
    if (gDir === 'left') dx = -1;
    else if (gDir === 'right') dx = 1;
    else if (gDir === 'up') dy = -1;
    else if (gDir === 'down') dy = 1;

    let movedAny = false;
    let iterations = 0;

    // Slide boxes in gravity direction until they hit solid barriers
    do {
      movedAny = false;
      iterations++;
      if (iterations > 100) break; // prevent inf loop

      currentEntities.forEach(box => {
        if (box.type === 'box' || box.type === 'mirror_box') {
          const tx = box.x + dx;
          const ty = box.y + dy;

          // Check cell status
          if (tx >= 0 && ty >= 0 && tx < currentGrid[0].length && ty < currentGrid.length) {
            const cell = currentGrid[ty][tx];
            const hasWall = cell.type === 'wall' || (cell.type === 'door' && !cell.isOpen);
            const hasOtherBox = currentEntities.some(e => e.id !== box.id && (e.type === 'box' || e.type === 'mirror_box') && e.x === tx && e.y === ty);
            
            // Check if player or echo is on destination
            const pEnt = currentEntities.find(e => e.type === 'player' && e.x === tx && e.y === ty);
            const isEchoOnCell = stateRef.current.echoSpawned && stateRef.current.echoPosition && stateRef.current.echoPosition.x === tx && stateRef.current.echoPosition.y === ty;

            if (!hasWall && !hasOtherBox && !pEnt && !isEchoOnCell) {
              box.x = tx;
              box.y = ty;
              movedAny = true;
            }
          }
        }
      });
    } while (movedAny);

    if (iterations > 1) {
      audio.playSfx('gravity');
    }
  };

  // Move the player (main action)
  const movePlayer = (dx: number, dy: number, dir: Direction) => {
    if (isWon || isDead) return;

    const freshEntities = [...stateRef.current.entities.map(e => ({ ...e }))];
    const freshGrid = [...stateRef.current.grid.map(row => [...row])];

    const pIdx = freshEntities.findIndex(e => e.type === 'player');
    if (pIdx === -1) return;

    const player = freshEntities[pIdx];
    const tx = player.x + dx;
    const ty = player.y + dy;

    // Symmetrical mirror positions if Mirror World Mode is active
    let mtx = tx;
    let mty = ty;
    if (level.isMirrorWorld) {
      const currentMirrorPos = getMirrorPosition(player);
      mtx = currentMirrorPos.x - dx; // Symmetrical horizontal move
      mty = currentMirrorPos.y + dy;
    }

    // 1. Check out of bounds
    if (tx < 0 || ty < 0 || tx >= level.width || ty >= level.height) {
      audio.playSfx('button'); // error blocked click
      return;
    }

    // 2. Validate target cell blocked states
    const targetCell = freshGrid[ty][tx];
    const mirrorTargetCell = level.isMirrorWorld ? freshGrid[mty][mtx] : null;

    if (targetCell.type === 'wall' || (targetCell.type === 'door' && !targetCell.isOpen)) {
      audio.playSfx('button');
      return;
    }

    if (level.isMirrorWorld && mirrorTargetCell && (mirrorTargetCell.type === 'wall' || (mirrorTargetCell.type === 'door' && !mirrorTargetCell.isOpen))) {
      audio.playSfx('button');
      return;
    }

    // 3. Handle key doors / lock checks
    if (targetCell.type === 'door' && !targetCell.isOpen && targetCell.targetId?.includes('key')) {
      if (stateRef.current.collectedKeysCount > 0) {
        stateRef.current.collectedKeysCount--;
        targetCell.isOpen = true;
        audio.playSfx('door');
        spawnParticles(tx, ty, '#facc15', 10);
      } else {
        audio.playSfx('button');
        return;
      }
    }

    // 4. Handle Movable Boxes pushing
    const boxOnTileIdx = freshEntities.findIndex(e => (e.type === 'box' || e.type === 'mirror_box') && e.x === tx && e.y === ty);
    if (boxOnTileIdx !== -1) {
      const box = freshEntities[boxOnTileIdx];
      const bx = tx + dx;
      const by = ty + dy;

      if (bx < 0 || by < 0 || bx >= level.width || by >= level.height) {
        audio.playSfx('button');
        return;
      }

      const boxDestCell = freshGrid[by][bx];
      const otherBoxOnDest = freshEntities.some(e => (e.type === 'box' || e.type === 'mirror_box') && e.x === bx && e.y === by);

      if (boxDestCell.type === 'wall' || (boxDestCell.type === 'door' && !boxDestCell.isOpen) || otherBoxOnDest) {
        audio.playSfx('button');
        return;
      }

      // Move the box
      box.x = bx;
      box.y = by;
      audio.playSfx('move');
      spawnParticles(bx, by, '#f97316', 4);

      // Handle Portal Teleportation for boxes
      if (boxDestCell.type === 'portal' && boxDestCell.targetId) {
        const linkedCell = findCellById(boxDestCell.targetId, freshGrid);
        if (linkedCell) {
          box.x = linkedCell.x;
          box.y = linkedCell.y;
          audio.playSfx('teleport');
          spawnParticles(linkedCell.x, linkedCell.y, '#10b981', 8);
        }
      }
    }

    // Handle Mirror Avatar pushing boxes symmetrically
    if (level.isMirrorWorld) {
      const mBoxOnTileIdx = freshEntities.findIndex(e => (e.type === 'box' || e.type === 'mirror_box') && e.x === mtx && e.y === mty);
      if (mBoxOnTileIdx !== -1) {
        const mBox = freshEntities[mBoxOnTileIdx];
        const mbx = mtx - dx;
        const mby = mty + dy;

        const mBoxDestCell = freshGrid[mby][mbx];
        const otherBoxOnDest = freshEntities.some(e => (e.type === 'box' || e.type === 'mirror_box') && e.x === mbx && e.y === mby);

        if (mBoxDestCell.type === 'wall' || (mBoxDestCell.type === 'door' && !mBoxDestCell.isOpen) || otherBoxOnDest) {
          audio.playSfx('button');
          return;
        }

        mBox.x = mbx;
        mBox.y = mby;
        audio.playSfx('move');
        spawnParticles(mbx, mby, '#f97316', 4);
      }
    }

    // 5. Apply the Player movement
    player.x = tx;
    player.y = ty;
    setMovesCount(m => m + 1);

    // Save action in history
    const action: PlayerAction = {
      timeMs: stateRef.current.levelTime,
      type: 'move',
      dx,
      dy,
      direction: dir,
    };
    
    const newHistory = [...stateRef.current.playerHistory, action];
    stateRef.current.playerHistory = newHistory;
    setPlayerHistory(newHistory);

    audio.playSfx('move');

    // 6. Check interactive floor switches/keys on player landing
    if (targetCell.type === 'portal' && targetCell.targetId) {
      const linked = findCellById(targetCell.targetId, freshGrid);
      if (linked) {
        player.x = linked.x;
        player.y = linked.y;
        audio.playSfx('teleport');
        spawnParticles(linked.x, linked.y, '#10b981', 8);
      }
    }

    // Key Collection
    const keyIdx = freshEntities.findIndex(e => e.type === 'key' && e.x === player.x && e.y === player.y);
    if (keyIdx !== -1) {
      freshEntities.splice(keyIdx, 1); // remove key
      stateRef.current.collectedKeysCount++;
      audio.playSfx('key');
      spawnParticles(player.x, player.y, '#eab308', 12);
    }

    // Color Switch Plates
    if (targetCell.type === 'color_switch') {
      const nextCol = stateRef.current.globalColor === 'red' ? 'blue' : 'red';
      stateRef.current.globalColor = nextCol;
      setGlobalColor(nextCol);
      toggleColorGates(nextCol, freshGrid);
      audio.playSfx('switch');
    }

    // Gravity Pads
    if (targetCell.type === 'gravity_pad' && targetCell.direction) {
      stateRef.current.gravity = targetCell.direction;
      setGravity(targetCell.direction);
      audio.playSfx('gravity');
      spawnParticles(player.x, player.y, '#10b981', 6);
    }

    // Spike checks
    if (targetCell.type === 'hazard') {
      triggerVaporization(player.x, player.y, 'Player');
      return;
    }

    // Run physics updates
    applyGravityToBoxes(freshGrid, freshEntities);
    updatePressurePlates(freshGrid, freshEntities);
    recalculateLasers(freshGrid, freshEntities);

    // Update state matrices
    stateRef.current.entities = freshEntities;
    setEntities(freshEntities);
    stateRef.current.grid = freshGrid;
    setGrid(freshGrid);

    // Check Win states
    checkWinCondition(player, freshGrid);
  };

  const findCellById = (id: string, currentGrid: Cell[][]): (Position & { cell: Cell }) | null => {
    for (let y = 0; y < currentGrid.length; y++) {
      for (let x = 0; x < currentGrid[0].length; x++) {
        if (currentGrid[y][x].id === id) {
          return { x, y, cell: currentGrid[y][x] };
        }
      }
    }
    return null;
  };

  const toggleColorGates = (activeCol: 'red' | 'blue', currentGrid: Cell[][]) => {
    for (let y = 0; y < currentGrid.length; y++) {
      for (let x = 0; x < currentGrid[0].length; x++) {
        if (currentGrid[y][x].type === 'color_gate') {
          // Open active color, close inactive color
          currentGrid[y][x].isOpen = currentGrid[y][x].color === activeCol;
        }
      }
    }
  };

  // Perform the duplicate holographic Echo's steps
  const executeEchoAction = (action: PlayerAction) => {
    if (isWon || isDead || !stateRef.current.echoPosition) return;

    const freshEntities = [...stateRef.current.entities.map(e => ({ ...e }))];
    const freshGrid = [...stateRef.current.grid.map(row => [...row])];
    const echo = stateRef.current.echoPosition;

    if (action.type === 'move' && action.dx !== undefined && action.dy !== undefined) {
      const tx = echo.x + action.dx;
      const ty = echo.y + action.dy;

      // Validate Echo boundary checks
      if (tx >= 0 && ty >= 0 && tx < level.width && ty < level.height) {
        const targetCell = freshGrid[ty][tx];
        
        // Echo cannot walk through walls or locked doors
        const isBlocked = targetCell.type === 'wall' || (targetCell.type === 'door' && !targetCell.isOpen);

        if (!isBlocked) {
          // Echo pushes boxes
          const boxIdx = freshEntities.findIndex(e => (e.type === 'box' || e.type === 'mirror_box') && e.x === tx && e.y === ty);
          let boxPushedSuccessfully = true;

          if (boxIdx !== -1) {
            const box = freshEntities[boxIdx];
            const bx = tx + action.dx;
            const by = ty + action.dy;

            if (bx >= 0 && by >= 0 && bx < level.width && by < level.height) {
              const boxDestCell = freshGrid[by][bx];
              const otherBox = freshEntities.some(e => (e.type === 'box' || e.type === 'mirror_box') && e.x === bx && e.y === by);

              if (boxDestCell.type !== 'wall' && !(boxDestCell.type === 'door' && !boxDestCell.isOpen) && !otherBox) {
                box.x = bx;
                box.y = by;
                audio.playSfx('move');
                spawnParticles(bx, by, '#c084fc', 4);
              } else {
                boxPushedSuccessfully = false;
              }
            } else {
              boxPushedSuccessfully = false;
            }
          }

          if (boxPushedSuccessfully) {
            // Update Echo coordinate
            const newEchoPos = { x: tx, y: ty };
            stateRef.current.echoPosition = newEchoPos;
            setEchoPosition(newEchoPos);

            // Trigger Portal triggers for Echo
            if (targetCell.type === 'portal' && targetCell.targetId) {
              const linked = findCellById(targetCell.targetId, freshGrid);
              if (linked) {
                stateRef.current.echoPosition = { x: linked.x, y: linked.y };
                setEchoPosition({ x: linked.x, y: linked.y });
                audio.playSfx('teleport');
                spawnParticles(linked.x, linked.y, '#c084fc', 8);
              }
            }

            // Trigger Hazards for Echo
            if (targetCell.type === 'hazard') {
              triggerVaporization(tx, ty, 'Echo');
              return;
            }
          }
        }
      }
    } else if (action.type === 'rotate_mirror' && action.entityId) {
      // Echo rotates adjacent mirror
      const mirror = freshEntities.find(e => e.id === action.entityId);
      if (mirror && mirror.type === 'mirror_box') {
        const nextDir = mirror.direction === 'up' ? 'right' : 'up';
        mirror.direction = nextDir;
        audio.playSfx('rotate');
        spawnParticles(mirror.x, mirror.y, '#f97316', 6);
      }
    }

    // Run physics updates
    applyGravityToBoxes(freshGrid, freshEntities);
    updatePressurePlates(freshGrid, freshEntities);
    recalculateLasers(freshGrid, freshEntities);

    stateRef.current.entities = freshEntities;
    setEntities(freshEntities);
    stateRef.current.grid = freshGrid;
    setGrid(freshGrid);
  };

  // Keyboard desktop hook
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isWon || isDead) return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault();
          movePlayer(0, -1, 'up');
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault();
          movePlayer(0, 1, 'down');
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault();
          movePlayer(-1, 0, 'left');
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault();
          movePlayer(1, 0, 'right');
          break;
        case ' ':
          // Rotate adjacent Mirror Box
          e.preventDefault();
          rotateAdjacentMirror();
          break;
        case 'r':
        case 'R':
          initLevel();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isWon, isDead]);

  const rotateAdjacentMirror = () => {
    const pEnt = stateRef.current.entities.find(e => e.type === 'player');
    if (!pEnt) return;

    const freshEntities = [...stateRef.current.entities.map(e => ({ ...e }))];
    const freshGrid = [...stateRef.current.grid.map(row => [...row])];

    // Find any mirror adjacent to player (up/down/left/right)
    const adjMirror = freshEntities.find(
      e =>
        e.type === 'mirror_box' &&
        Math.abs(e.x - pEnt.x) + Math.abs(e.y - pEnt.y) === 1
    );

    if (adjMirror) {
      const nextDir = adjMirror.direction === 'up' ? 'right' : 'up';
      adjMirror.direction = nextDir;
      audio.playSfx('rotate');
      spawnParticles(adjMirror.x, adjMirror.y, '#f97316', 8);

      // Record this mirror rotation in history so Echo does it too!
      const action: PlayerAction = {
        timeMs: stateRef.current.levelTime,
        type: 'rotate_mirror',
        entityId: adjMirror.id,
      };
      const newHistory = [...stateRef.current.playerHistory, action];
      stateRef.current.playerHistory = newHistory;
      setPlayerHistory(newHistory);

      recalculateLasers(freshGrid, freshEntities);
      stateRef.current.entities = freshEntities;
      setEntities(freshEntities);
      stateRef.current.grid = freshGrid;
      setGrid(freshGrid);
    }
  };

  const checkWinCondition = (player: Entity, currentGrid: Cell[][]) => {
    const playerCell = currentGrid[player.y][player.x];
    
    // Check if player lands on the Goal portal
    let playerWon = playerCell.type === 'goal';

    // If Mirror World Mode is active, Mirror Avatar must also land on their goal!
    if (level.isMirrorWorld && playerWon) {
      const mirrorPos = getMirrorPosition(player);
      const mirrorCell = currentGrid[mirrorPos.y][mirrorPos.x];
      playerWon = mirrorCell.type === 'goal';
    }

    if (playerWon) {
      stateRef.current.isWon = true;
      setIsWon(true);
      audio.playSfx('level_complete');
      spawnParticles(player.x, player.y, '#10b981', 30);

      // Save accomplishments to stats!
      const secElapsed = Math.floor(stateRef.current.levelTime / 1000);
      const beatsTime = secElapsed <= level.parTime;
      const beatsMoves = movesCount <= level.parMoves;

      // Star calculation
      let stars = 1;
      if (beatsTime && beatsMoves) stars = 3;
      else if (beatsTime || beatsMoves) stars = 2;

      // Coins reward
      let earnedCoins = 50; // base reward
      if (beatsTime) earnedCoins += 25;
      if (beatsMoves) earnedCoins += 25;
      
      const isFirstTime = !stats.completedLevels.includes(level.id);
      if (isFirstTime) earnedCoins += 50;
      if (isDaily) earnedCoins += 200; // massive daily challenge reward

      // Update lists
      const updatedCompleted = isFirstTime && !isDaily && !isEndless
        ? [...stats.completedLevels, level.id]
        : stats.completedLevels;

      const updatedStars = { ...stats.levelStars };
      if (!isDaily && !isEndless) {
        updatedStars[level.id] = Math.max(stats.levelStars[level.id] || 0, stars);
      }

      // Check Achievements unlocks
      const achievementsUnlocked = [...stats.achievements];
      if (level.id === 'w1_l1' && !achievementsUnlocked.includes('first_echo')) {
        achievementsUnlocked.push('first_echo');
      }
      if (level.id === 'w1_l4' && !achievementsUnlocked.includes('portal_traveler')) {
        achievementsUnlocked.push('portal_traveler');
      }
      if (level.id === 'w2_l1' && !achievementsUnlocked.includes('laser_survivor')) {
        achievementsUnlocked.push('laser_survivor');
      }
      if (level.id === 'w3_l1' && !achievementsUnlocked.includes('gravity_master')) {
        achievementsUnlocked.push('gravity_master');
      }
      if (isDaily && !achievementsUnlocked.includes('daily_champion')) {
        achievementsUnlocked.push('daily_champion');
      }

      // Check Daily streak updates
      let streak = stats.dailyStreak;
      let lastDailyDate = stats.lastDailyChallenge;
      if (isDaily) {
        const todayStr = new Date().toISOString().split('T')[0];
        lastDailyDate = todayStr;
        streak += 1;
      }

      onUpdateStats({
        ...stats,
        completedLevels: updatedCompleted,
        levelStars: updatedStars,
        coins: stats.coins + earnedCoins,
        achievements: achievementsUnlocked,
        dailyStreak: streak,
        lastDailyChallenge: lastDailyDate,
      });
    }
  };

  // Convert layout grid coordinate mapping for rendering
  const getSkinColorClass = (skin: string) => {
    switch (skin) {
      case 'golden_spark': return 'bg-yellow-500 shadow-yellow-500/50';
      case 'emerald_matrix': return 'bg-emerald-500 shadow-emerald-500/50';
      case 'ruby_plasma': return 'bg-red-500 shadow-red-500/50';
      case 'purple_portal': return 'bg-violet-500 shadow-violet-500/50';
      default: return 'bg-cyan-500 shadow-cyan-500/50';
    }
  };

  const getSymmetricMirrorSkin = (skin: string) => {
    return 'bg-pink-500 shadow-pink-500/50'; // Ruby clone avatar representation
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 text-slate-200 font-sans flex flex-col items-center">
      
      {/* Top HUD Strip */}
      <div id="board_hud" className="w-full bg-slate-900/80 border border-slate-800 p-4 rounded-2xl flex flex-wrap justify-between items-center gap-4 shadow-xl mb-6">
        <button
          onClick={onExit}
          id="btn_back_to_menu"
          className="flex items-center gap-1 text-xs font-bold font-mono text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer px-3 py-1.5 bg-slate-800/40 rounded-xl border border-cyan-500/10"
        >
          <ArrowLeft size={14} /> Exit
        </button>

        <div className="text-center">
          <h2 className="font-bold text-lg font-mono text-cyan-400 truncate max-w-[200px]">{level.name}</h2>
          <p className="text-[10px] text-slate-400 font-mono">World 0{level.world}</p>
        </div>

        {/* Dynamic statistics readout */}
        <div className="flex gap-4 font-mono text-xs">
          <div className="bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-850 flex items-center gap-1">
            <Clock size={14} className="text-cyan-400" />
            <span className="font-bold text-slate-100">{Math.floor(levelTime / 1000)}s</span>
            <span className="text-slate-500">/ {level.parTime}s</span>
          </div>

          <div className="bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-850 flex items-center gap-1">
            <Award size={14} className="text-yellow-400" />
            <span className="font-bold text-slate-100">{movesCount}</span>
            <span className="text-slate-500">/ {level.parMoves} moves</span>
          </div>
        </div>
      </div>

      {/* Main Puzzle Area */}
      <div className="w-full flex flex-col md:flex-row gap-6 justify-center items-stretch mb-6">
        
        {/* Playable Grid */}
        <div
          id="canvas_container"
          className="flex-1 bg-slate-950 p-6 rounded-3xl border border-slate-800/60 shadow-2xl relative overflow-hidden flex items-center justify-center min-h-[380px] touch-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Echo status bar */}
          <div className="absolute top-3 left-4 right-4 flex items-center justify-between font-mono text-[10px]">
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-500 animate-ping" />
              <span className="text-violet-400 font-bold">Temporal Echo Engine:</span>
              <span className="text-slate-400">
                {levelTime < 5000 ? `${Math.ceil((5000 - levelTime) / 1000)}s until Echo` : 'Echo is ACTIVE'}
              </span>
            </div>

            {stateRef.current.gravity !== 'down' && (
              <span className="bg-orange-500/10 border border-orange-500/20 text-orange-400 px-2 py-0.5 rounded uppercase font-semibold">
                Gravity: {stateRef.current.gravity}
              </span>
            )}
          </div>

          {/* Render Actual Grid */}
          <div
            id="game_grid"
            className="grid gap-1.5 bg-slate-900/20 p-2 rounded-2xl border border-slate-900"
            style={{
              gridTemplateColumns: `repeat(${level.width}, minmax(0, 1fr))`,
              width: '100%',
              maxWidth: '440px',
            }}
          >
            {grid.map((row, y) =>
              row.map((cell, x) => {
                // Find actors on this cell
                const pEnt = entities.find(e => e.type === 'player' && e.x === x && e.y === y);
                const isEchoOnCell = echoSpawned && echoPosition && echoPosition.x === x && echoPosition.y === y;
                const isMirrorAvatarOnCell = level.isMirrorWorld && pEnt && getMirrorPosition(pEnt).x === x && getMirrorPosition(pEnt).y === y;

                // Interactive objects on top
                const hasBox = entities.find(e => e.type === 'box' && e.x === x && e.y === y);
                const hasMirrorBox = entities.find(e => e.type === 'mirror_box' && e.x === x && e.y === y);
                const hasKey = entities.find(e => e.type === 'key' && e.x === x && e.y === y);

                const player = entities.find(e => e.type === 'player');
                const isAdjacent = player && ((Math.abs(x - player.x) === 1 && y === player.y) || (Math.abs(y - player.y) === 1 && x === player.x));

                return (
                  <div
                    key={cell.id}
                    onClick={() => handleCellClick(x, y)}
                    className={`aspect-square rounded-lg flex items-center justify-center relative overflow-hidden transition-all duration-150 ${
                      isAdjacent ? 'cursor-pointer hover:ring-2 hover:ring-cyan-500/50 active:scale-95' : ''
                    } ${
                      cell.type === 'wall'
                        ? 'bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700 shadow shadow-slate-950/40 z-10'
                        : cell.type === 'goal'
                        ? 'bg-emerald-950/40 border border-emerald-500/30'
                        : cell.type === 'switch'
                        ? cell.isActive
                          ? 'bg-yellow-500/10 border border-yellow-400 shadow shadow-yellow-500/10'
                          : 'bg-slate-950 border border-yellow-500/20'
                        : cell.type === 'door'
                        ? cell.isOpen
                          ? 'bg-cyan-950/20 border border-cyan-500/10 opacity-30'
                          : 'bg-gradient-to-br from-cyan-600 to-cyan-800 border-2 border-cyan-400 shadow shadow-cyan-950 z-10'
                        : cell.type === 'color_gate'
                        ? cell.color === 'red'
                          ? cell.isOpen
                            ? 'bg-red-950/20 border border-red-500/10 opacity-30'
                            : 'bg-gradient-to-br from-red-600 to-red-800 border-2 border-red-400 shadow shadow-red-950 z-10'
                          : cell.isOpen // blue gate
                          ? 'bg-blue-950/20 border border-blue-500/10 opacity-30'
                          : 'bg-gradient-to-br from-blue-600 to-blue-800 border-2 border-blue-400 shadow shadow-blue-950 z-10'
                        : cell.type === 'portal'
                        ? 'bg-emerald-950 border border-emerald-500/40'
                        : cell.type === 'hazard'
                        ? 'bg-red-950/40 border border-red-500/30'
                        : 'bg-slate-950/80 border border-slate-900/60'
                    }`}
                  >
                    {/* Grid Coordinates helper on developer mode, or subtle cyber dots */}
                    <div className="absolute inset-0 bg-radial-gradient from-transparent to-slate-950/10 pointer-events-none" />

                    {/* RENDER ELEMENTS */}
                    {cell.type === 'goal' && (
                      <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-400 animate-spin flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-emerald-400" />
                      </div>
                    )}

                    {cell.type === 'portal' && (
                      <div className="w-5 h-5 rounded-full border-2 border-emerald-400 border-dashed animate-spin" />
                    )}

                    {cell.type === 'hazard' && (
                      <div className="w-4 h-4 bg-red-500 rotate-45 transform flex items-center justify-center animate-pulse">
                        <div className="w-2 h-2 bg-slate-950 rotate-45" />
                      </div>
                    )}

                    {/* DYNAMIC ENTITIES */}
                    {hasKey && (
                      <div className="w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center border border-yellow-300 animate-bounce shadow shadow-yellow-500/50 z-20">
                        <span className="text-[9px] font-black font-mono text-slate-950">k</span>
                      </div>
                    )}

                    {hasBox && !hasKey && (
                      <div className="w-5/6 h-5/6 bg-gradient-to-br from-orange-500 to-orange-700 border border-orange-400 rounded-md shadow shadow-orange-950/60 z-20 flex items-center justify-center">
                        <span className="text-[10px] font-bold font-mono text-slate-900">*</span>
                      </div>
                    )}

                    {hasMirrorBox && !hasKey && (
                      <div className="w-5/6 h-5/6 bg-gradient-to-br from-slate-700 to-slate-800 border border-orange-500/40 rounded-md shadow shadow-slate-950 z-20 flex items-center justify-center">
                        {/* Diagonal reflection line */}
                        <div
                          className={`w-full h-0.5 bg-orange-400 shadow shadow-orange-500/50 transform ${
                            hasMirrorBox.direction === 'up' ? 'rotate-45' : '-rotate-45'
                          }`}
                        />
                      </div>
                    )}

                    {/* ACTORS OVERLAY */}
                    {pEnt && (
                      <div className={`w-5/6 h-5/6 rounded-full ${getSkinColorClass(activeSkin)} animate-pulse shadow-lg z-30 flex items-center justify-center border border-white/20`}>
                        <span className="text-[8px] font-black font-mono text-white">@</span>
                      </div>
                    )}

                    {isMirrorAvatarOnCell && level.isMirrorWorld && (
                      <div className={`w-5/6 h-5/6 rounded-full ${getSymmetricMirrorSkin(activeSkin)} animate-pulse shadow-lg z-30 flex items-center justify-center border border-white/20`}>
                        <span className="text-[8px] font-black font-mono text-white">M</span>
                      </div>
                    )}

                    {isEchoOnCell && !pEnt && (
                      <div className="w-5/6 h-5/6 rounded-full bg-violet-600 shadow shadow-violet-500/60 opacity-80 z-30 flex items-center justify-center border border-violet-400 animate-pulse">
                        <span className="text-[8px] font-black font-mono text-white">E</span>
                      </div>
                    )}

                    {/* Particle renderer */}
                    {particles
                      .filter(p => Math.floor(p.x) === x && Math.floor(p.y) === y)
                      .map(p => (
                        <div
                          key={p.id}
                          className="absolute w-1.5 h-1.5 rounded-full pointer-events-none"
                          style={{
                            backgroundColor: p.color,
                            opacity: p.alpha,
                            left: `${(p.x % 1) * 100}%`,
                            top: `${(p.y % 1) * 100}%`,
                          }}
                        />
                      ))}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Level Controls & Side Guide Panel */}
        <div className="w-full md:w-64 flex flex-col justify-between gap-4">
          
          {/* Action Hint Card */}
          <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800 space-y-2 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-xs font-mono text-slate-400 flex items-center gap-1.5 uppercase">
                <Sparkles size={14} className="text-yellow-400" /> Paradox Telemetry
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mt-2">
                {level.description}
              </p>
            </div>

            <div className="border-t border-slate-850 pt-3">
              <button
                onClick={() => setShowHint(h => !h)}
                className="text-xs text-cyan-400 hover:underline font-mono flex items-center gap-1 cursor-pointer"
              >
                <HelpCircle size={12} /> {showHint ? 'Hide Hint' : 'Reveal Quantum Hint'}
              </button>
              {showHint && (
                <p className="text-[11px] text-yellow-400 bg-yellow-500/5 p-2 rounded-xl border border-yellow-500/10 mt-2 leading-relaxed">
                  {level.hint}
                </p>
              )}
            </div>
          </div>

          {/* Quick Action Button Strip */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={initLevel}
              className="py-3.5 bg-slate-850 hover:bg-slate-800 border border-slate-700 text-slate-300 font-bold font-mono text-xs rounded-2xl cursor-pointer flex items-center justify-center gap-1 transition-all"
            >
              <RefreshCw size={14} /> RESET (R)
            </button>
            <button
              onClick={rotateAdjacentMirror}
              className="py-3.5 bg-gradient-to-br from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 text-white font-bold font-mono text-xs rounded-2xl cursor-pointer flex items-center justify-center gap-1 shadow-lg shadow-cyan-500/10 transition-all"
            >
              ROTATE (SPC)
            </button>
          </div>
        </div>
      </div>

      {/* On-Screen Mobile D-PAD controls */}
      <div id="virtual_dpad" className="w-full max-w-[280px] bg-slate-900/40 p-4 rounded-3xl border border-slate-850/60 mb-6 select-none">
        <div className="grid grid-cols-3 gap-2 w-full max-w-[220px] mx-auto select-none touch-manipulation">
          {/* Row 1 */}
          <div></div>
          <button
            onClick={() => movePlayer(0, -1, 'up')}
            className="w-14 h-14 bg-slate-800/80 active:bg-cyan-500 active:text-slate-950 hover:bg-slate-750 text-cyan-400 border border-slate-700 rounded-2xl flex items-center justify-center cursor-pointer shadow-lg active:scale-95 transition-all select-none touch-manipulation"
            style={{ touchAction: 'manipulation', WebkitTapHighlightColor: 'transparent' }}
          >
            <ArrowUp size={22} />
          </button>
          <div></div>

          {/* Row 2 */}
          <button
            onClick={() => movePlayer(-1, 0, 'left')}
            className="w-14 h-14 bg-slate-800/80 active:bg-cyan-500 active:text-slate-950 hover:bg-slate-750 text-cyan-400 border border-slate-700 rounded-2xl flex items-center justify-center cursor-pointer shadow-lg active:scale-95 transition-all select-none touch-manipulation"
            style={{ touchAction: 'manipulation', WebkitTapHighlightColor: 'transparent' }}
          >
            <ArrowLeftIcon size={22} />
          </button>
          
          <button
            onClick={rotateAdjacentMirror}
            className="w-14 h-14 bg-gradient-to-br from-violet-600 to-indigo-700 active:from-cyan-500 active:to-blue-600 hover:from-violet-500 hover:to-indigo-600 text-white border border-violet-500/30 rounded-2xl flex flex-col items-center justify-center cursor-pointer shadow-lg active:scale-95 transition-all select-none touch-manipulation font-mono"
            style={{ touchAction: 'manipulation', WebkitTapHighlightColor: 'transparent' }}
            title="Rotate Mirror (Space)"
          >
            <span className="text-[9px] font-black uppercase tracking-tighter">ROT</span>
            <span className="text-[7px] text-violet-300 font-bold opacity-80">SPC</span>
          </button>

          <button
            onClick={() => movePlayer(1, 0, 'right')}
            className="w-14 h-14 bg-slate-800/80 active:bg-cyan-500 active:text-slate-950 hover:bg-slate-750 text-cyan-400 border border-slate-700 rounded-2xl flex items-center justify-center cursor-pointer shadow-lg active:scale-95 transition-all select-none touch-manipulation"
            style={{ touchAction: 'manipulation', WebkitTapHighlightColor: 'transparent' }}
          >
            <ArrowRight size={22} />
          </button>

          {/* Row 3 */}
          <div></div>
          <button
            onClick={() => movePlayer(0, 1, 'down')}
            className="w-14 h-14 bg-slate-800/80 active:bg-cyan-500 active:text-slate-950 hover:bg-slate-750 text-cyan-400 border border-slate-700 rounded-2xl flex items-center justify-center cursor-pointer shadow-lg active:scale-95 transition-all select-none touch-manipulation"
            style={{ touchAction: 'manipulation', WebkitTapHighlightColor: 'transparent' }}
          >
            <ArrowDown size={22} />
          </button>
          <div></div>
        </div>
      </div>

      {/* Level Complete / Victory Modal */}
      {isWon && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-emerald-500/40 max-w-sm w-full p-6 rounded-3xl text-center space-y-6 shadow-2xl shadow-emerald-500/10 animate-scale-in">
            <div className="inline-flex p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400">
              <Trophy size={36} />
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black font-mono text-emerald-400 tracking-wide">LEVEL COMPLETE</h3>
              <p className="text-xs text-slate-400">Chronos paradox successfully resolved.</p>
            </div>

            {/* Stars summary */}
            <div className="flex justify-center gap-2 my-2">
              {[1, 2, 3].map((starIdx) => {
                const completedInParTime = Math.floor(levelTime / 1000) <= level.parTime;
                const completedInParMoves = movesCount <= level.parMoves;
                let active = false;
                if (starIdx === 1) active = true; // Always 1 star for completion
                if (starIdx === 2) active = completedInParTime || completedInParMoves;
                if (starIdx === 3) active = completedInParTime && completedInParMoves;

                return (
                  <Star
                    key={starIdx}
                    size={28}
                    className={`${
                      active
                        ? 'text-yellow-400 fill-yellow-400 animate-bounce'
                        : 'text-slate-700 fill-transparent'
                    }`}
                  />
                );
              })}
            </div>

            {/* Scoreboard stats */}
            <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-850 font-mono text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Time Taken:</span>
                <span className="font-bold text-slate-100">{Math.floor(levelTime / 1000)}s / {level.parTime}s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Moves Made:</span>
                <span className="font-bold text-slate-100">{movesCount} / {level.parMoves}</span>
              </div>
            </div>

            {isEndless && onPlayNextEndless ? (
              <div className="flex flex-col gap-2 w-full">
                <button
                  onClick={onPlayNextEndless}
                  className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-mono font-black rounded-2xl shadow-lg shadow-cyan-500/20 cursor-pointer transition-all flex items-center justify-center gap-1.5"
                >
                  <Sparkles size={16} /> PLAY NEXT LEVEL
                </button>
                <button
                  onClick={onExit}
                  className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono font-bold rounded-2xl cursor-pointer transition-all text-xs"
                >
                  Return to Core
                </button>
              </div>
            ) : (
              <button
                onClick={onExit}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-mono font-bold rounded-2xl shadow-lg shadow-emerald-500/20 cursor-pointer transition-all"
              >
                Return to Core
              </button>
            )}
          </div>
        </div>
      )}

      {/* Vaporization / Death overlay */}
      {isDead && (
        <div className="fixed inset-0 bg-red-950/20 backdrop-blur-sm z-40 flex items-center justify-center">
          <div className="text-center space-y-2 animate-pulse">
            <h3 className="text-3xl font-black font-mono text-red-500 tracking-wider">CHRONOS PARADOX</h3>
            <p className="text-xs text-red-400/80 font-mono">Quantum de-coherence detected. Re-calibrating timeline...</p>
          </div>
        </div>
      )}

    </div>
  );
}
