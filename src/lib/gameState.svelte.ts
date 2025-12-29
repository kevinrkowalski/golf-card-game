import type { Player } from './types';

export const defaultPlayerState: Player = { name: '', score: 0 };

export const gameState = $state({
	players: [] as Player[],
	round: 1
});