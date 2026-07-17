import { Level, Cell, Entity, Position, Direction } from '../types';

// Simple helper to generate unique IDs
const genId = () => Math.random().toString(36).substr(2, 9);

interface TextLevel {
  id: string;
  name: string;
  description: string;
  world: number;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert';
  parTime: number;
  parMoves: number;
  hint: string;
  gravity?: Direction;
  isMirrorWorld?: boolean;
  map: string[];
  // Connections: switch x,y -> door x,y, or portal x,y -> portal x,y
  connections?: { from: [number, number]; to: [number, number] }[];
  // Initial directions for laser emitters/receivers, mirror boxes, etc.
  directions?: Record<string, Direction>;
}

const textLevels: TextLevel[] = [
  // --- WORLD 1: ECHO BASICS ---
  {
    id: 'w1_l1',
    name: 'First Steps',
    description: 'Walk to the pressure plate, stand on it for a moment, then walk to the door. 5 seconds later, your Echo will repeat your steps and open the door for you.',
    world: 1,
    difficulty: 'Easy',
    parTime: 15,
    parMoves: 12,
    hint: 'Step on the switch, wait briefly, then run to the door before your Echo arrives to press it!',
    map: [
      '#######',
      '#@....#',
      '#.###.G',
      '#S#D###',
      '#######'
    ],
    connections: [
      { from: [1, 3], to: [3, 3] } // Switch at (1,3) opens Door at (3,3)
    ]
  },
  {
    id: 'w1_l2',
    name: 'Double Trouble',
    description: 'Two switches must be pressed simultaneously to open the final door. You can press one, while your Echo presses the other.',
    world: 1,
    difficulty: 'Easy',
    parTime: 20,
    parMoves: 18,
    hint: 'Go press the bottom switch first, wait 2 seconds, then rush to the top switch!',
    map: [
      '#########',
      '#S..#..G#',
      '#@..#D###',
      '#.......#',
      '#S......#',
      '#########'
    ],
    connections: [
      { from: [1, 1], to: [5, 2] }, // Switch 1 opens Door
      { from: [1, 4], to: [5, 2] }  // Switch 2 also linked to Door
    ]
  },
  {
    id: 'w1_l3',
    name: 'Key To Success',
    description: 'Use your Echo to grab keys or open pathways. A simple box can be pushed to hold down a pressure plate forever.',
    world: 1,
    difficulty: 'Easy',
    parTime: 25,
    parMoves: 20,
    hint: 'Push the box onto the switch to keep the door open indefinitely.',
    map: [
      '#########',
      '#@..*...#',
      '###.D####',
      '#S..#..G#',
      '#########'
    ],
    connections: [
      { from: [1, 3], to: [4, 2] }
    ]
  },
  {
    id: 'w1_l4',
    name: 'Portal Shift',
    description: 'Portals teleports anything that enters them—including you, your Echo, and boxes!',
    world: 1,
    difficulty: 'Medium',
    parTime: 30,
    parMoves: 24,
    hint: 'The Echo can carry a box through the portal. Use this to trigger remote plates.',
    map: [
      '###########',
      '#@...P#..G#',
      '#####.#D###',
      '#S...P#..*#',
      '###########'
    ],
    connections: [
      { from: [5, 1], to: [5, 3] }, // Link Portal at (5,1) to Portal at (5,3)
      { from: [1, 3], to: [7, 2] }  // Switch at (1,3) opens Door at (7,2)
    ]
  },
  {
    id: 'w1_l5',
    name: 'Chamber of Locks',
    description: 'Collect the key to unlock the golden gate. Plan your movements so your Echo does not trap you!',
    world: 1,
    difficulty: 'Medium',
    parTime: 35,
    parMoves: 30,
    hint: 'Grab the key, wait for the Echo to open the toggle gate, then rush through.',
    map: [
      '###########',
      '#@...#k...#',
      '####.D#####',
      '#S.......G#',
      '###########'
    ],
    connections: [
      { from: [1, 3], to: [4, 2] }
    ]
  },

  // --- WORLD 2: LASER & ELEMENTAL ---
  {
    id: 'w2_l1',
    name: 'Laser Barrier',
    description: 'Lasers block your path. Use a movable Mirror Box to reflect lasers and hit the receiver, unlocking the door.',
    world: 2,
    difficulty: 'Medium',
    parTime: 40,
    parMoves: 25,
    hint: 'Push the Mirror Box into the laser beam and stand back. Rotate it using spacebar or tap.',
    map: [
      '###########',
      '#@..M.....#',
      '###.L######',
      '#E...D...G#',
      '###########'
    ],
    connections: [
      { from: [1, 3], to: [5, 3] } // Receiver at (1,3) opens Door at (5,3)
    ],
    directions: {
      '3,2': 'down', // Laser Emitter facing down
      '1,3': 'right' // Laser Receiver facing right
    }
  },
  {
    id: 'w2_l2',
    name: 'Reflective Echo',
    description: 'Sometimes you cannot reach a Mirror Box yourself. Program your Echo to push or rotate the mirror for you!',
    world: 2,
    difficulty: 'Hard',
    parTime: 45,
    parMoves: 35,
    hint: 'Move to the right, wait, tap the interact button to rotate the mirror, then step aside.',
    map: [
      '#############',
      '#@...#...M..#',
      '####.#..L####',
      '#E..D#......G',
      '#############'
    ],
    connections: [
      { from: [1, 3], to: [4, 3] }
    ],
    directions: {
      '8,2': 'left', // Emitter
      '1,3': 'right' // Receiver
    }
  },
  {
    id: 'w2_l3',
    name: 'Color Split',
    description: 'Red and Blue color gates swap states whenever a Color Switch is pressed. Time your steps precisely.',
    world: 2,
    difficulty: 'Medium',
    parTime: 40,
    parMoves: 28,
    hint: 'Step on the color switch to make the red gate passable and blue gate solid, then vice versa.',
    map: [
      '###########',
      '#@..R..B..G',
      '###.C.#####',
      '#.........#',
      '###########'
    ],
    directions: {}
  },
  {
    id: 'w2_l4',
    name: 'Paradox Loop',
    description: 'Combine portals, lasers, and switches in a tightly integrated sequence.',
    world: 2,
    difficulty: 'Hard',
    parTime: 50,
    parMoves: 40,
    hint: 'Send a box through the portal to redirect the laser, opening the exit door.',
    map: [
      '#############',
      '#@...*...P..#',
      '#####D#######',
      '#L...E...P.G#',
      '#############'
    ],
    connections: [
      { from: [9, 1], to: [9, 3] }, // Portal pair
      { from: [5, 3], to: [5, 2] }  // Receiver opens Door
    ],
    directions: {
      '1,3': 'right',
      '5,3': 'left'
    }
  },
  {
    id: 'w2_l5',
    name: 'The Laser Maze',
    description: 'Multiple lasers must be redirected simultaneously. Utilize both mirror boxes and your Echo to survive.',
    world: 2,
    difficulty: 'Hard',
    parTime: 60,
    parMoves: 48,
    hint: 'Position one mirror, then let your Echo position the second mirror to hit the final receiver.',
    map: [
      '#############',
      '#@..M....M..#',
      '#L..E#######',
      '#...L.....E##',
      '#....D....G##',
      '#############'
    ],
    connections: [
      { from: [10, 3], to: [5, 4] } // Receiver 2 opens door
    ],
    directions: {
      '1,2': 'down',
      '4,2': 'up',
      '4,3': 'right',
      '10,3': 'left'
    }
  },

  // --- WORLD 3: DIMENSIONAL SHIFT ---
  {
    id: 'w3_l1',
    name: 'Gravity Flip',
    description: 'Step on a Gravity Pad to change the direction of gravity. Boxes and actors will fall in that direction!',
    world: 3,
    difficulty: 'Medium',
    parTime: 35,
    parMoves: 18,
    hint: 'Invert gravity to make the box fall onto the high ceiling switch.',
    map: [
      '#########',
      '#S...*..#',
      '#@......#',
      '#...V...#',
      '#####D###',
      '#......G#',
      '#########'
    ],
    connections: [
      { from: [1, 1], to: [5, 4] }
    ],
    directions: {
      '4,3': 'up' // Gravity pad flips gravity UP
    }
  },
  {
    id: 'w3_l2',
    name: 'Mirror World',
    description: 'You are mirrored! A shadow avatar moves symmetrically. Both must reach their respective portals safely.',
    world: 3,
    difficulty: 'Hard',
    parTime: 45,
    parMoves: 26,
    isMirrorWorld: true,
    hint: 'Your movements are mirrored symmetrically. Use walls to align both avatars with their goals.',
    map: [
      '###########',
      '#@.......@#',
      '#.##...##.#',
      '#S.......S#',
      '#G...D...G#',
      '###########'
    ],
    connections: [
      { from: [1, 3], to: [5, 4] },
      { from: [9, 3], to: [5, 4] }
    ]
  },
  {
    id: 'w3_l3',
    name: 'The Rotator',
    description: 'Stepping on a Rotator Tile rotates the entire room 90 degrees. Gravity adapts to the new orientation!',
    world: 3,
    difficulty: 'Hard',
    parTime: 50,
    parMoves: 32,
    hint: 'Rotate the room to slide the heavy box out of the way and reach the key.',
    map: [
      '#########',
      '#@..*...#',
      '#.###...#',
      '#O..D..G#',
      '#########'
    ],
    connections: [
      { from: [1, 3], to: [4, 3] } // Rotator also acts as an opening switch for the goal door!
    ],
    directions: {
      '1,3': 'right' // Rotator rotates CW
    }
  },
  {
    id: 'w3_l4',
    name: 'Spike Dash',
    description: 'Be careful! Spike hazards will instantly reset you. Let your Echo take the risk first.',
    world: 3,
    difficulty: 'Hard',
    parTime: 40,
    parMoves: 25,
    hint: 'The Echo can cross spikes safely if you disable them using a switch. Plan the timing.',
    map: [
      '###########',
      '#@..H.H.H.#',
      '#S..#####.G',
      '#...D.....#',
      '###########'
    ],
    connections: [
      { from: [1, 2], to: [4, 3] }
    ]
  },
  {
    id: 'w3_l5',
    name: 'Echo Paradox',
    description: 'The ultimate puzzle. Gravity pads, color switches, lasers, and mirrors combine in a massive temporal cascade.',
    world: 3,
    difficulty: 'Expert',
    parTime: 80,
    parMoves: 50,
    hint: 'First trigger the color switch, then flip gravity, and let your Echo guide the laser to open the final pathway.',
    map: [
      '#############',
      '#@...V...M..#',
      '#R...B..#####',
      '#L...E..#..G#',
      '#.C..D..#...#',
      '#############'
    ],
    connections: [
      { from: [5, 3], to: [5, 4] }
    ],
    directions: {
      '5,1': 'up',
      '1,3': 'right',
      '5,3': 'left'
    }
  }
];

// Custom text map parser to create a full Level object
export function parseTextLevel(textLvl: TextLevel): Level {
  const height = textLvl.map.length;
  const width = textLvl.map[0].length;
  const grid: Cell[][] = [];
  const entities: Entity[] = [];

  // Initialize empty grid
  for (let y = 0; y < height; y++) {
    grid[y] = [];
    for (let x = 0; x < width; x++) {
      const cellId = `cell_${textLvl.id}_${x}_${y}`;
      grid[y][x] = {
        id: cellId,
        type: 'floor',
      };
    }
  }

  // Set up linked portals mapping so we can link portal IDs
  let lastPortalId: string | null = null;

  for (let y = 0; y < height; y++) {
    const row = textLvl.map[y];
    for (let x = 0; x < width; x++) {
      const char = row[x];
      const cell = grid[y][x];
      const coordKey = `${x},${y}`;

      switch (char) {
        case '#':
          cell.type = 'wall';
          break;
        case 'G':
          cell.type = 'goal';
          break;
        case 'S':
          cell.type = 'switch';
          cell.isActive = false;
          break;
        case 'T':
          cell.type = 'toggle';
          cell.isActive = false;
          break;
        case 'D':
          cell.type = 'door';
          cell.isOpen = false;
          break;
        case 'R':
          cell.type = 'color_gate';
          cell.color = 'red';
          cell.isOpen = false; // Closed by default
          break;
        case 'B':
          cell.type = 'color_gate';
          cell.color = 'blue';
          cell.isOpen = true; // Open by default
          break;
        case 'C':
          cell.type = 'color_switch';
          break;
        case 'H':
          cell.type = 'hazard';
          break;
        case 'L':
          cell.type = 'laser_emitter';
          cell.direction = textLvl.directions?.[coordKey] || 'down';
          break;
        case 'E':
          cell.type = 'laser_receiver';
          cell.direction = textLvl.directions?.[coordKey] || 'up';
          cell.isActive = false;
          break;
        case 'V':
          cell.type = 'gravity_pad';
          cell.direction = textLvl.directions?.[coordKey] || 'up';
          break;
        case 'O':
          cell.type = 'rotator';
          cell.direction = textLvl.directions?.[coordKey] || 'right';
          break;
        case 'P':
          cell.type = 'portal';
          const pId = genId();
          cell.targetId = pId; // we will link portals
          if (lastPortalId) {
            // Bind them together
            cell.targetId = lastPortalId;
            // find other portal and bind it back
            for (let py = 0; py < height; py++) {
              for (let px = 0; px < width; px++) {
                if (grid[py][px].type === 'portal' && grid[py][px].targetId === lastPortalId && (px !== x || py !== y)) {
                  grid[py][px].targetId = cell.id;
                  cell.targetId = grid[py][px].id;
                }
              }
            }
            lastPortalId = null;
          } else {
            lastPortalId = cell.id;
          }
          break;

        // Dynamic entities placement (on top of floor)
        case '@':
          // Player entity
          entities.push({
            id: `player_${genId()}`,
            type: 'player',
            x,
            y,
          });
          break;
        case '*':
          // Box entity
          entities.push({
            id: `box_${genId()}`,
            type: 'box',
            x,
            y,
          });
          break;
        case 'M':
          // Mirror Box entity
          entities.push({
            id: `mirror_${genId()}`,
            type: 'mirror_box',
            x,
            y,
            direction: textLvl.directions?.[coordKey] || 'up',
          });
          break;
        case 'k':
          // Key entity
          entities.push({
            id: `key_${genId()}`,
            type: 'key',
            x,
            y,
          });
          break;
      }
    }
  }

  // Connect switches to doors / targets
  if (textLvl.connections) {
    textLvl.connections.forEach(({ from, to }) => {
      const [fx, fy] = from;
      const [tx, ty] = to;
      if (grid[fy] && grid[fy][fx] && grid[ty] && grid[ty][tx]) {
        grid[fy][fx].targetId = grid[ty][tx].id;
      }
    });
  }

  return {
    id: textLvl.id,
    name: textLvl.name,
    description: textLvl.description,
    width,
    height,
    grid,
    entities,
    world: textLvl.world,
    difficulty: textLvl.difficulty,
    parTime: textLvl.parTime,
    parMoves: textLvl.parMoves,
    hint: textLvl.hint,
    gravity: textLvl.gravity || 'down',
    isMirrorWorld: textLvl.isMirrorWorld || false,
  };
}

export const storyLevels: Level[] = textLevels.map(parseTextLevel);

// Seed-based random number generator to keep procedurals deterministic if needed
function seededRandom(seed: number) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

// Procedural level generator for Endless Mode
export function generateProceduralLevel(levelIndex: number, difficulty: 'Easy' | 'Medium' | 'Hard'): Level {
  const seed = levelIndex * 1337;
  const seededRand = (s: number) => {
    const x = Math.sin(s) * 10000;
    return x - Math.floor(x);
  };
  
  let rngSeed = seed;
  const nextRand = () => {
    rngSeed += 1;
    return seededRand(rngSeed);
  };

  // Choose sizes based on difficulty
  let width = 7;
  let height = 7;
  let difficultyName: 'Easy' | 'Medium' | 'Hard' = difficulty;
  
  if (difficulty === 'Medium') {
    width = 9;
    height = 9;
  } else if (difficulty === 'Hard') {
    width = 11;
    height = 11;
  }

  const grid: Cell[][] = [];
  const entities: Entity[] = [];

  // Generate blank floors and border walls
  for (let y = 0; y < height; y++) {
    grid[y] = [];
    for (let x = 0; x < width; x++) {
      const isWall = x === 0 || y === 0 || x === width - 1 || y === height - 1;
      grid[y][x] = {
        id: `procedural_cell_${x}_${y}`,
        type: isWall ? 'wall' : 'floor',
      };
    }
  }

  // Define critical positions
  const px = 1;
  const py = 1;
  const gx = width - 2;
  const gy = height - 2;

  // Place player and goal
  entities.push({
    id: `player_proc_${genId()}`,
    type: 'player',
    x: px,
    y: py,
  });

  grid[gy][gx] = {
    id: `goal_proc`,
    type: 'goal',
  };

  // Place a blocking door near the goal
  const doorX = width - 2;
  const doorY = height - 3;
  grid[doorY][doorX] = {
    id: `door_proc`,
    type: 'door',
    isOpen: false,
  };

  // Place a switch at another side of the room to force Echo timing!
  const switchX = 1;
  const switchY = height - 2;
  grid[switchY][switchX] = {
    id: `switch_proc`,
    type: 'switch',
    isActive: false,
    targetId: `door_proc`,
  };

  // Fill in random elements depending on difficulty and seed
  for (let y = 2; y < height - 2; y++) {
    for (let x = 2; x < width - 2; x++) {
      // Don't override critical paths/locations
      if ((x === px && y === py) || (x === gx && y === gy) || (x === doorX && y === doorY) || (x === switchX && y === switchY)) {
        continue;
      }

      const randomVal = nextRand();
      
      // Walls
      if (randomVal < 0.18) {
        grid[y][x].type = 'wall';
      } 
      // Pushable box
      else if (randomVal > 0.82 && difficulty !== 'Easy') {
        entities.push({
          id: `box_proc_${genId()}`,
          type: 'box',
          x,
          y,
        });
      }
      // Hazard blocks (spikes) - only for Hard
      else if (randomVal > 0.77 && randomVal <= 0.82 && difficulty === 'Hard') {
        grid[y][x].type = 'hazard';
      }
    }
  }

  // Inject PORTAL PAIR for Medium & Hard
  if (difficulty !== 'Easy' && nextRand() > 0.4) {
    const p1x = 2;
    const p1y = height - 3;
    const p2x = width - 3;
    const p2y = 2;

    if (grid[p1y] && grid[p1y][p1x] && grid[p2y] && grid[p2y][p2x]) {
      const portal1Id = `portal_proc_1_${genId()}`;
      const portal2Id = `portal_proc_2_${genId()}`;

      grid[p1y][p1x] = {
        id: portal1Id,
        type: 'portal',
        targetId: portal2Id,
      };
      grid[p2y][p2x] = {
        id: portal2Id,
        type: 'portal',
        targetId: portal1Id,
      };
    }
  }

  // Inject COLOR GATES / SWITCH for Hard
  if (difficulty === 'Hard' && nextRand() > 0.5) {
    const colGateX = Math.floor(width / 2);
    const colGateY = Math.floor(height / 2);
    const colSwitchX = width - 2;
    const colSwitchY = 1;

    if (grid[colGateY] && grid[colGateY][colGateX]) {
      grid[colGateY][colGateX] = {
        id: `color_gate_proc_${genId()}`,
        type: 'color_gate',
        color: 'red',
        isOpen: false,
      };
    }
    if (grid[colSwitchY] && grid[colSwitchY][colSwitchX]) {
      grid[colSwitchY][colSwitchX] = {
        id: `color_switch_proc_${genId()}`,
        type: 'color_switch',
      };
    }
  }

  // Make sure player starting area and critical pathways are clear of walls
  const clearCoords = [
    [px, py], [px + 1, py], [px, py + 1],
    [gx, gy], [gx, gy - 1], [gx - 1, gy],
    [doorX, doorY], [doorX - 1, doorY], [doorX, doorY - 1],
    [switchX, switchY], [switchX + 1, switchY], [switchX, switchY - 1]
  ];
  clearCoords.forEach(([cx, cy]) => {
    if (grid[cy] && grid[cy][cx] && grid[cy][cx].type === 'wall') {
      grid[cy][cx].type = 'floor';
    }
  });

  // Add a key and key door for Medium/Hard
  if (difficulty !== 'Easy') {
    const keyX = Math.floor(2 + nextRand() * (width - 4));
    const keyY = Math.floor(2 + nextRand() * (height - 4));
    
    // Ensure key space is a floor
    if (grid[keyY] && grid[keyY][keyX]) {
      if (grid[keyY][keyX].type === 'wall') {
        grid[keyY][keyX].type = 'floor';
      }
      
      entities.push({
        id: `key_proc`,
        type: 'key',
        x: keyX,
        y: keyY,
      });

      // Place key door somewhere blocking
      const dX = Math.floor(width / 2);
      const dY = Math.floor(height / 2);
      if (grid[dY] && grid[dY][dX] && grid[dY][dX].type === 'floor') {
        grid[dY][dX] = {
          id: `keydoor_proc`,
          type: 'door',
          isOpen: false,
        };
        // Link switch to key door
        grid[switchY][switchX].targetId = `keydoor_proc`;
      }
    }
  }

  const isMirror = difficulty === 'Hard' && nextRand() > 0.6;

  return {
    id: `procedural_${levelIndex}`,
    name: `Neural Echo #${levelIndex}`,
    description: `A procedurally synthesized neuro-puzzle of ${difficultyName} complexity. Run to the plate, then head to the exit!`,
    width,
    height,
    grid,
    entities,
    world: 4, // Procedural World
    difficulty: difficultyName,
    parTime: 40 + Math.min(60, Math.floor(levelIndex * 0.5)),
    parMoves: 25 + Math.min(40, Math.floor(levelIndex * 0.3)),
    hint: 'Trigger the pressure plates in coordinated sequence. Let your Echo hold pathways while you move past the temporal barriers.',
    gravity: 'down',
    isMirrorWorld: isMirror,
  };
}
