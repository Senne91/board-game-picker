export type Complexity = 'light' | 'medium' | 'heavy';

export interface BoardGame {
  /**
   * Unique id of the game, used in URLs such as /games/ticket-to-ride.
   * - Seed games use a slug: a readable id made from the name
   *   ("Ticket to Ride" -> "ticket-to-ride").
   * - Games added through the app get a random UUID from the (fake) backend.
   */
  id: string;
  name: string;
  description: string;
  minPlayers: number;
  maxPlayers: number;
  playTimeMinutes: number;
  complexity: Complexity;
  categories: string[];
  year: number;
}
