<script lang="ts">
	import { shuffle } from '$lib/helpers';
	import Card from '../components/Card.svelte';

	const cardNums = [2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K', 'A'];
	const cardSuits = ['heart', 'spade', 'club', 'diamond'];
	const cards = cardNums.flatMap((cardNum) => cardSuits.map((cardSuit) => ({ cardNum, cardSuit })));

	const shuffledCards = shuffle(cards);
</script>

<div class="table">
	<div class="table-center">
		<Card num={8} suit='hearts' />
	</div>
</div>

<style>
	:global(*, *:before, *:after) {
		box-sizing: border-box;
		margin: 0;
		padding: 0;
	}

	.table {
		position: relative;
		width: 100svw;
		height: 100svh;
		background-color: #35654d;
		display: grid;
		align-items: center;
		justify-content: center;
	}

	.table-center {
		border: 2px solid #fff;
		width: 25svw;
		height: auto;
		aspect-ratio: 1;
	}
</style>
