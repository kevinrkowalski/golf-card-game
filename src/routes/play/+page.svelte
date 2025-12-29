<script lang="ts">
	import { gameState } from '$lib/gameState.svelte';
	import { shuffle, playerGridPositions } from '$lib/helpers';
	import Card from '../../components/Card.svelte';

	const cardNums = [2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K', 'A'];
	const cardSuits = ['heart', 'spade', 'club', 'diamond'];
	const cards = cardNums.flatMap((cardNum) => cardSuits.map((cardSuit) => ({ cardNum, cardSuit })));
	const shuffledCards = shuffle(cards);
</script>

<div class="table">
	<div class="table-center"></div>
	{#each gameState.players as player, index}
		<div
			style:grid-column={playerGridPositions[index]?.column}
			style:grid-row={playerGridPositions[index]?.row}
		>
			<div>
				<h3>{player.name}</h3>
				- {player.score}
			</div>
		</div>
	{/each}
</div>

<style>
	.table {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		grid-template-rows: repeat(5, 1fr);
	}

	.table-center {
		position: relative;
		border: 2px solid #fff;
		/* width: 25svw; */
		/* height: auto; */
		aspect-ratio: 1;
		grid-column-start: 3;
		grid-column-end: 4;
		grid-row-start: 3;
		grid-row-end: 4;
	}

	h3 {
		display: inline-block;
		text-transform: capitalize;
		font-weight: normal;
	}
</style>
