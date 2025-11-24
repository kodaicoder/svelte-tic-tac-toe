<script lang="ts">
  import type { Game } from '../game.svelte';
  import Square from './Square.svelte';

  interface Props {
    game: Game;
  }

  let { game }: Props = $props();
</script>

<div
  class="grid grid-cols-3 gap-3 rounded-xl bg-gray-200 dark:bg-gray-800 p-3 shadow-2xl transition-colors duration-300"
>
  {#each game.board as cell, i}
    <Square
      value={cell}
      onClick={() => game.makeMove(i)}
      disabled={!!cell || !!game.winner}
    />
  {/each}
</div>
