<script lang="ts">
  import type { Player } from '../game.svelte';

  interface Props {
    value: Player | null;
    onClick: () => void;
    disabled?: boolean;
  }

  let { value, onClick, disabled = false }: Props = $props();
</script>

<button
  class="flex h-24 w-24 items-center justify-center rounded-lg text-5xl font-bold transition-all duration-200
  {value
    ? 'bg-gray-100 dark:bg-gray-700 shadow-inner'
    : 'bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-700 shadow-md hover:-translate-y-0.5'} 
  disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:bg-white dark:disabled:hover:bg-gray-900"
  onclick={onClick}
  {disabled}
  aria-label={value ? `Square occupied by ${value}` : 'Empty square'}
>
  {#if value}
    <span
      class="animate-scale-in {value === 'X'
        ? 'text-blue-500 dark:text-blue-400'
        : 'text-rose-500 dark:text-rose-400'}">{value}</span
    >
  {/if}
</button>

<style>
  @keyframes scale-in {
    0% {
      transform: scale(0);
      opacity: 0;
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }
  .animate-scale-in {
    animation: scale-in 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
  }
</style>
