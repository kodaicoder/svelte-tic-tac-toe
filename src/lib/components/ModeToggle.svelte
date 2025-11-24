<script lang="ts">
  interface Props {
    mode: 'basic' | 'advanced';
    onToggle: () => void;
    onInfo: () => void;
  }

  let { mode, onToggle, onInfo }: Props = $props();
</script>

<div
  class="flex items-center gap-3 bg-gray-200 dark:bg-gray-900 p-2 rounded-full border border-gray-300 dark:border-gray-800 transition-colors"
>
  <button
    class="px-4 py-1.5 rounded-full text-sm font-medium transition-all {mode ===
    'basic'
      ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
      : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'}"
    onclick={() => mode !== 'basic' && onToggle()}
  >
    Basic
  </button>
  <button
    class="px-4 py-1.5 rounded-full text-sm font-medium transition-all {mode ===
    'advanced'
      ? 'bg-purple-600 text-white shadow-md'
      : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'}"
    onclick={() => mode !== 'advanced' && onToggle()}
  >
    Advanced
  </button>

  <button
    class="ml-1 p-1.5 text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors rounded-full hover:bg-gray-300 dark:hover:bg-gray-800"
    onclick={onInfo}
    aria-label="What is Advanced Mode?"
    title="What is Advanced Mode?"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      ><circle cx="12" cy="12" r="10"></circle><line
        x1="12"
        y1="16"
        x2="12"
        y2="12"
      ></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg
    >
  </button>
</div>
