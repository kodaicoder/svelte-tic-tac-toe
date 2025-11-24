<script lang="ts">
  import { Game } from './lib/game.svelte';
  import Board from './lib/components/Board.svelte';
  import GameInfo from './lib/components/GameInfo.svelte';
  import ScoreBoard from './lib/components/ScoreBoard.svelte';
  import InfoModal from './lib/components/InfoModal.svelte';
  import ThemeToggle from './lib/components/ThemeToggle.svelte';
  import ModeToggle from './lib/components/ModeToggle.svelte';
  import { theme } from './lib/theme.svelte';

  const game = new Game();
  let showInfo = $state(false);

  $effect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', theme.isDark);
      localStorage.setItem('theme', theme.isDark ? 'dark' : 'light');
    }
  });
</script>

<main
  class="flex min-h-screen flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 p-4 font-sans text-gray-900 dark:text-white transition-colors duration-300 selection:bg-blue-500 selection:text-white"
>
  <div class="absolute top-4 right-4">
    <ThemeToggle />
  </div>

  <InfoModal isOpen={showInfo} onClose={() => (showInfo = false)} />

  <div class="flex flex-col items-center gap-10">
    <div class="text-center">
      <h1
        class="bg-gradient-to-r from-blue-400 to-rose-400 bg-clip-text text-6xl font-extrabold text-transparent"
      >
        Tic Tac Toe
      </h1>
      <p class="mt-2 text-gray-400">Classic game, modern feel.</p>
    </div>

    <div class="flex flex-col lg:flex-row items-start gap-12">
      <!-- Desktop: ScoreBoard on Left -->
      <div class="hidden lg:block">
        <ScoreBoard
          scores={game.scores[game.mode]}
          mode={game.mode}
          onClear={() => game.clearScores(game.mode)}
        />
      </div>

      <div class="flex flex-col items-center gap-8">
        <!-- Mode Toggle -->
        <ModeToggle
          mode={game.mode}
          onToggle={() => game.toggleMode()}
          onInfo={() => (showInfo = true)}
        />

        <Board {game} />
        <GameInfo {game} />

        <!-- Mobile: ScoreBoard below GameInfo -->
        <div class="block lg:hidden w-full">
          <ScoreBoard
            scores={game.scores[game.mode]}
            mode={game.mode}
            onClear={() => game.clearScores(game.mode)}
          />
        </div>
      </div>
    </div>
  </div>
</main>
