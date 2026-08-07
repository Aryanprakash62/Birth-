export type Step = 'loading' | 'intro' | 'memories' | 'balloons' | 'final';

export interface MemoryCard {
  id: number;
  message: string;
  subtext?: string;
  icon: string;
  bgGradient: string;
  accentColor: string;
}

export interface Balloon {
  id: number;
  x: number; // percentage
  y: number; // percentage
  speed: number;
  size: number;
  color: string;
  stringAngle: number;
  popped: boolean;
}

export interface SurpriseSettings {
  recipientName: string;
  senderName: string;
  customMessages: string[];
  autoPlayMusic: boolean;
}
