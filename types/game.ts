/**
 * TypeScript type definitions for Codenames game state.
 * Mirrors backend Pydantic models.
 */

export enum CardColor {
  RED = "RED",
  BLUE = "BLUE",
  NEUTRAL = "NEUTRAL",
  ASSASSIN = "ASSASSIN",
}

export enum Team {
  RED = "RED",
  BLUE = "BLUE",
  SPECTATOR = "SPECTATOR",
}

export enum PlayerRole {
  SPYMASTER = "SPYMASTER",
  OPERATIVE = "OPERATIVE",
  SPECTATOR = "SPECTATOR",
}

export enum GamePhase {
  LOBBY = "LOBBY",
  SETUP = "SETUP",
  PLAYING = "PLAYING",
  ENDED = "ENDED",
}

export interface Card {
  word: string;
  color: CardColor | null; // Null if unrevealed and viewer is Operative
  revealed: boolean;
}

export interface Player {
  id: string;
  nickname: string;
  team: Team;
  role: PlayerRole;
}

export interface Clue {
  word: string;
  count: number;  // Can be 0 (warning), -1 (unlimited), or positive integer
  team: Team;
  guesses_remaining: number;  // Track remaining guesses for operatives
}

export interface GameState {
  slug: string;
  board: Card[];
  players: Player[];
  phase: GamePhase;
  current_turn: Team;
  red_remaining: number;
  blue_remaining: number;
  last_clue: Clue | null;
  guesses_made_this_turn: number;  // Track guesses in current turn
  winner: Team | null;

  // Client metadata
  your_player_id: string | null;
  your_team: Team | null;
  your_role: PlayerRole | null;
}

// Socket.IO event payload types
export interface JoinRoomPayload {
  slug: string;
  nickname: string;
}

export interface SetRolePayload {
  slug: string;
  team: Team;
  role: PlayerRole;
}

export interface SendCluePayload {
  slug: string;
  word: string;
  count: number;
}

export interface RevealCardPayload {
  slug: string;
  card_index: number;
}

export interface EndTurnPayload {
  slug: string;
}

export interface ResetGamePayload {
  slug: string;
}

export interface ErrorPayload {
  message: string;
}
