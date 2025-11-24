<script lang="ts">
  import type { Game } from '../game.svelte';

  interface Props {
    game: Game;
  }

  let { game }: Props = $props();
</script>

<div class="flex flex-col items-center gap-6">
  <div class="flex flex-col items-center gap-4">
    <div
      class="text-xl font-medium text-gray-600 dark:text-gray-300 transition-colors"
    >
      {#if game.winner}
        <span class="text-2xl font-bold text-green-500 dark:text-green-400"
          >Winner: {game.winner} 🎉</span
        >
      {:else if game.isDraw}
        <span class="text-2xl font-bold text-yellow-500 dark:text-yellow-400"
          >It's a Draw! 🤝</span
        >
      {:else}
        <span
          >Current Turn: <span
            class="font-bold {game.turn === 'X'
              ? 'text-blue-500 dark:text-blue-400'
              : 'text-rose-500 dark:text-rose-400'}">{game.turn}</span
          ></span
        >
      {/if}
    </div>

    <button
      class="rounded-full bg-gray-200 dark:bg-gray-800 px-6 py-2 font-semibold text-gray-700 dark:text-white transition-all hover:bg-gray-300 dark:hover:bg-gray-700 hover:scale-105 active:scale-95 shadow-md"
      onclick={() => game.reset()}
    >
      Reset Game
    </button>
  </div>
</div>
