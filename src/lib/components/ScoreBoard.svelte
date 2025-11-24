<script lang="ts">
  interface Props {
    scores: { X: number; O: number; Draws: number };
    mode: 'basic' | 'advanced';
    onClear: () => void;
  }

  let { scores, mode, onClear }: Props = $props();

  let totalGames = $derived(scores.X + scores.O + scores.Draws);
</script>

<div
  class="flex flex-col gap-4 rounded-xl bg-gray-200 dark:bg-gray-800 p-6 shadow-xl w-full lg:w-64 transition-colors duration-300 {mode ===
  'advanced'
    ? 'border-2 border-purple-500/50 dark:border-purple-500/30'
    : ''}"
>
  <div class="text-center mb-2">
    <h3
      class="text-xl font-bold text-gray-800 dark:text-gray-200 transition-colors"
    >
      Score Board
    </h3>
    <span
      class="text-xs font-medium uppercase tracking-wider {mode === 'advanced'
        ? 'text-purple-600 dark:text-purple-400'
        : 'text-gray-500 dark:text-gray-500'} transition-colors"
    >
      {mode} Mode
    </span>
  </div>

  <div class="flex flex-col gap-3">
    <div
      class="flex justify-between items-center p-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 transition-colors"
    >
      <span class="font-bold text-blue-600 dark:text-blue-400">Player X</span>
      <span class="text-2xl font-mono font-bold text-gray-800 dark:text-white"
        >{scores.X}</span
      >
    </div>

    <div
      class="flex justify-between items-center p-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 transition-colors"
    >
      <span class="font-bold text-rose-600 dark:text-rose-400">Player O</span>
      <span class="text-2xl font-mono font-bold text-gray-800 dark:text-white"
        >{scores.O}</span
      >
    </div>

    <div
      class="flex justify-between items-center p-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 transition-colors"
    >
      <span class="font-medium text-gray-600 dark:text-gray-400">Draws</span>
      <span class="text-xl font-mono font-bold text-gray-700 dark:text-gray-300"
        >{scores.Draws}</span
      >
    </div>
  </div>

  <div
    class="mt-2 border-t border-gray-300 dark:border-gray-700 pt-3 transition-colors"
  >
    <div class="flex justify-between items-center px-3">
      <span
        class="font-medium text-gray-600 dark:text-gray-500 transition-colors"
        >Total Games</span
      >
      <span
        class="text-xl font-mono font-bold text-gray-700 dark:text-gray-300 ml-2"
        >{totalGames}</span
      >
    </div>
  </div>

  <button
    class="mt-2 w-full rounded-lg bg-red-500/10 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-500/20 transition-colors"
    onclick={onClear}
  >
    Clear History
  </button>
</div>
