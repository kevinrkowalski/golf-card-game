<script lang="ts">
	let { num, suit } = $props();
</script>

<div class="playing-card">
	<span>{num}</span>
	{#if suit === 'hearts'}
		<span>&#9829;</span>
	{:else}
		<span>{suit}</span>
	{/if}
</div>

<style>
	.playing-card {
		position: absolute;
		top: 30%;
		left: 30%;
		background-color: #fff;
		aspect-ratio: 2/3;
		width: 8rem;
		border-radius: 12px;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		font-size: 2.5rem;
	}
</style>
