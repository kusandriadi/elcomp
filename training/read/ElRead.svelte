<script>
    import LearnLetters from './components/LearnLetters.svelte';
    import LearnReading from './components/LearnReading.svelte';
    import TypingGame from './components/TypingGame.svelte';
    import TrainingScore from '../TrainingScore.svelte';
    import { readingNavigation, navigateToPage } from '../utils/navigation.js';
    import { GAME_CONSTANTS } from '../utils/constants.js';

    export let initialScreen = 'setup';
    let screen = initialScreen;
    let finalScore = 0;
    const totalQuestions = GAME_CONSTANTS.TOTAL_QUESTIONS;

    function handleSwitch(event) {
        if (event.detail.screen === 'setup') {
            navigateToPage('reading', '/elcomp/read');
            return;
        }
        if (event.detail.screen === 'game') {
            navigateToPage('read-typing', '/elcomp/read/typing');
            return;
        }
        screen = event.detail.screen;
        if (event.detail.score !== undefined) {
            finalScore = event.detail.score;
        }
    }
</script>

<div class="flex items-center justify-center min-h-screen p-4 font-poppins">
    {#if screen === 'setup'}
        <div class="card text-center">
            <h1 class="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-2">Ayo Belajar Membaca!</h1>
            <p class="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">Pilih latihan yang kamu suka di bawah ini.</p>
            <div class="space-y-3 sm:space-y-4">
                <button on:click={readingNavigation.toLetter} class="btn-primary w-full text-base sm:text-lg">
                    📚 Mengenal Huruf
                </button>
                <button on:click={readingNavigation.toWord} class="btn-primary w-full text-base sm:text-lg">
                    📖 Belajar Membaca
                </button>
                <button on:click={readingNavigation.toTyping} class="btn-primary w-full text-base sm:text-lg">
                    ⌨️ Game Mengetik
                </button>
            </div>
        </div>

    {:else if screen === 'learn-letters'}
        <LearnLetters on:switch={handleSwitch} />

    {:else if screen === 'learn-reading'}
        <LearnReading on:switch={handleSwitch} />

    {:else if screen === 'typing-game'}
        <TypingGame on:switch={handleSwitch} />

    {:else if screen === 'training-score'}
        <TrainingScore score={finalScore} {totalQuestions} on:switch={handleSwitch} />
    {/if}
</div>