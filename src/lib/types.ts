export type Pt = [number, number];

export const AGE_GROUPS = ["U6", "U7", "U8", "U9", "U10", "U11", "U12", "U13", "U14", "U16", "U18", "Senior"] as const;
export type AgeGroup = (typeof AGE_GROUPS)[number];

export type Category =
  | "warmup"
  | "handling"
  | "evasion"
  | "attack"
  | "support"
  | "defence"
  | "contact"
  | "breakdown"
  | "kicking"
  | "setpiece"
  | "game"
  | "conditioning"
  | "cooldown";

export const CATEGORY_LABEL: Record<Category, string> = {
  warmup: "Warm-up",
  handling: "Handling",
  evasion: "Evasion",
  attack: "Attack",
  support: "Support play",
  defence: "Defence",
  contact: "Tackle & contact",
  breakdown: "Breakdown",
  kicking: "Kicking",
  setpiece: "Set piece",
  game: "Game",
  conditioning: "Conditioning",
  cooldown: "Cool-down",
};

export type Theme =
  | "handling"
  | "passing"
  | "catching"
  | "evasion"
  | "support"
  | "tackle"
  | "ruck"
  | "maul"
  | "defence"
  | "attack"
  | "kicking"
  | "lineout"
  | "scrum"
  | "decision"
  | "conditioning"
  | "communication"
  | "fun";

export const THEMES: { id: Theme; label: string }[] = [
  { id: "passing", label: "Passing" },
  { id: "catching", label: "Catching" },
  { id: "handling", label: "Handling under pressure" },
  { id: "evasion", label: "Evasion & footwork" },
  { id: "attack", label: "Attack & overloads" },
  { id: "support", label: "Support play" },
  { id: "decision", label: "Decision making" },
  { id: "defence", label: "Defence" },
  { id: "tackle", label: "Tackle technique" },
  { id: "ruck", label: "Breakdown & ruck" },
  { id: "maul", label: "Maul" },
  { id: "kicking", label: "Kicking & catching high balls" },
  { id: "lineout", label: "Lineout" },
  { id: "scrum", label: "Scrum" },
  { id: "conditioning", label: "Fitness (with the ball)" },
  { id: "communication", label: "Communication" },
  { id: "fun", label: "Fun & engagement" },
];

/** 0 = no contact (tag/touch), 1 = contact-lite (shields, bags, walking pace),
 *  2 = controlled contact (technique, part speed), 3 = live contact */
export type ContactLevel = 0 | 1 | 2 | 3;

export const CONTACT_LABEL: Record<ContactLevel, string> = {
  0: "No contact (tag/touch)",
  1: "Contact-lite (shields & bags)",
  2: "Controlled contact (technique)",
  3: "Full contact",
};

export type Kit = "cones" | "balls" | "bibs" | "tackle bags" | "hit shields" | "tags" | "kicking tee";

export type Team = "a" | "d" | "n" | "c" | "b";

export interface Actor {
  id: string;
  /** a = attack (navy), d = defence (red), n = neutral/feeder, c = coach, b = tackle bag */
  t: Team;
  /** one position per frame; shorter paths hold their last point */
  p: Pt[];
  /** carries a hit shield */
  s?: boolean;
  /** frames where the player is on the ground */
  down?: number[];
  /** frames where the player jumps / is lifted */
  up?: number[];
  label?: string;
}

export interface Diagram {
  w: number;
  h: number;
  /** ms per frame */
  ms?: number;
  frames: number;
  actors: Actor[];
  /** holder id or point, one per frame */
  ball?: (string | Pt)[];
  cones?: Pt[];
  /** try line / gain line markings: y values */
  lines?: { y: number; label?: string }[];
  zones?: { x: number; y: number; w: number; h: number; label?: string }[];
}

export interface Drill {
  id: string;
  name: string;
  cat: Category;
  themes: Theme[];
  /** inclusive index range into AGE_GROUPS */
  ages: [number, number];
  contact: ContactLevel;
  /** players per group */
  players: { min: number; ideal: number; max: number };
  /** default and allowed minutes */
  mins: number;
  minMins: number;
  maxMins: number;
  area: string;
  kit: Kit[];
  intensity: 1 | 2 | 3;
  summary: string;
  setup: string[];
  run: string[];
  points: string[];
  /** short phrases read aloud in Pitch Mode */
  cues: string[];
  prog: string[];
  reg: string[];
  safety?: string;
  diagram: Diagram;
}

export interface SessionInput {
  age: number;
  squad: number;
  minutes: number;
  themes: Theme[];
  contact: ContactLevel;
  kit: Kit[];
  coaches: number;
  seed: number;
  /** weather-aware tweaks */
  weather?: "dry" | "wet" | "hot" | "cold";
  /** drill that must be in the session */
  include?: string;
}

export interface SessionBlock {
  kind: "drill" | "water";
  drillId?: string;
  minutes: number;
  groups?: number;
  groupSize?: number;
  note?: string;
}

export interface Session {
  title: string;
  input: SessionInput;
  blocks: SessionBlock[];
  notes: string[];
  createdAt: string;
  source?: "builder" | "ai" | "shared";
}
