<script lang="ts">
	import type { Player } from '$lib/types';
	import { gameState } from '$lib/gameState.svelte';
	import { goto } from '$app/navigation';

	const players: Player[] = $derived(gameState.players);
	let formRef: HTMLFormElement | null;

	const handleAddPlayer = (e: SubmitEvent) => {
		e.preventDefault();
		const form = e.target as HTMLFormElement;
		const formData = new FormData(form);
		const playerName = formData.get('player') as string;

		if (playerName && playerName.trim()) {
			players.push({ name: playerName.trim(), score: 0 });
			form.reset();
		}

		console.log(players);
	};

	const handleRemovePlayer = (name: string) => {
		const playerIndex = players.findIndex((player) => player.name === name);
		players.splice(playerIndex, 1);
	};

	const handlePlayClick = (e: MouseEvent) => {
		formRef?.requestSubmit();
		goto('/play');
	};
</script>

<div class="table">
	<div class="add-players">
		<p>Add Players</p>
		<div class="add-player">
			{#each players as player}
				<div class="player">
					<input type="text" bind:value={player.name} name={player.name} />
					<button type="button" onclick={() => handleRemovePlayer(player.name)}
						>Remove Player</button
					>
				</div>
			{/each}
			<form onsubmit={handleAddPlayer} bind:this={formRef}>
				<input type="text" placeholder="..." name="player" value="" />
				<button type="submit">Add Player</button>
			</form>
		</div>
		<button class="play" type="button" onclick={handlePlayClick}>Play</button>
	</div>
</div>

<style>
	.play {
		display: inline-block;
		padding: 0.5rem 1rem;
		background-color: lightgrey;
		border: none;
		color: #000;
		border-radius: 0.5rem;
		font-size: inherit;

		&:hover {
			background-color: hsl(from lightgrey h s calc(l - 10));
		}
	}

	.add-players {
		display: flex;
		flex-direction: column;
	}

	.add-player {
		margin-block: 1rem;
		display: flex;
		flex-direction: column;

		input,
		button {
			font-size: inherit;
		}
	}
</style>
