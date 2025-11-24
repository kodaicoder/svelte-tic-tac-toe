<script lang="ts">
  interface Props {
    isOpen: boolean;
    onClose: () => void;
  }

  let { isOpen, onClose }: Props = $props();

  $effect(() => {
    if (typeof document !== 'undefined') {
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }
    return () => {
      if (typeof document !== 'undefined') {
        document.body.style.overflow = '';
      }
    };
  });
</script>

{#if isOpen}
  <!-- Backdrop -->
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm transition-opacity"
    onclick={onClose}
    role="button"
    tabindex="0"
    onkeydown={(e) => e.key === 'Escape' && onClose()}
    aria-label="Close modal"
  >
    <!-- Modal Content -->
    <div
      class="relative w-full max-w-md scale-100 transform rounded-2xl bg-white dark:bg-gray-900 p-6 shadow-2xl transition-all border border-gray-200 dark:border-gray-800"
      onclick={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      tabindex="-1"
      onkeydown={(e) => e.key === 'Escape' && onClose()}
    >
      <button
        class="absolute right-4 top-4 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
        onclick={onClose}
        aria-label="Close"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          ><line x1="18" y1="6" x2="6" y2="18"></line><line
            x1="6"
            y1="6"
            x2="18"
            y2="18"
          ></line></svg
        >
      </button>

      <h2
        id="modal-title"
        class="mb-4 text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2"
      >
        <span class="text-purple-600 dark:text-purple-400">Advanced Mode</span> Rules
      </h2>

      <div class="space-y-4 text-gray-600 dark:text-gray-300">
        <p>
          Advanced Mode adds a strategic twist to the classic game with <strong
            class="text-gray-900 dark:text-white"
            >FIFO (First-In, First-Out)</strong
          > logic.
        </p>

        <div class="rounded-lg bg-gray-100 dark:bg-gray-800 p-4">
          <ul class="list-disc pl-5 space-y-2">
            <li>
              Each player can have a maximum of <strong
                class="text-purple-600 dark:text-purple-400">3 marks</strong
              > on the board at once.
            </li>
            <li>
              If you place a 4th mark, your <strong
                class="text-red-500 dark:text-red-400"
                >oldest mark is removed</strong
              > automatically.
            </li>
            <li>This prevents stalemates and forces you to think ahead!</li>
          </ul>
        </div>

        <p class="text-sm text-gray-500 dark:text-gray-400 italic">
          Tip: Watch out! Your winning move might disappear if you're not
          careful.
        </p>
      </div>

      <button
        class="mt-6 w-full rounded-lg bg-purple-600 py-2.5 font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-md"
        onclick={onClose}
      >
        Got it!
      </button>
    </div>
  </div>
{/if}
