export enum HeroRole {
  TANK = 'Tank',
  FIGHTER = 'Fighter',
  ASSASSIN = 'Assassin',
  MAGE = 'Mage',
  MARKSMAN = 'Marksman',
  SUPPORT = 'Support',
  UNKNOWN = 'Unknown'
}

export interface Skill {
  name: string;
  type: 'Passive' | 'Skill 1' | 'Skill 2' | 'Ultimate' | 'Special';
  description: string;
  cooldown?: string;
}

export interface HeroData {
  name: string;
  title: string; // e.g., "The Flash of Lightning"
  role: HeroRole[];
  specialty: string; // e.g., "Burst/Poke"
  lane: string; // e.g., "Mid Lane", "Gold Lane"
  price: {
    battlePoints: number;
    diamonds: number;
  };
  loreShort: string;
  skills: Skill[];
  recommendedBuild: string[]; // List of item names
  counters: string[]; // Heroes this hero counters
  counteredBy: string[]; // Heroes that counter this hero
  tips: string; // Brief gameplay strategy
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
