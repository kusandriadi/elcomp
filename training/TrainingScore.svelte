<script>
    import { onMount, createEventDispatcher } from 'svelte';
    import { createSynth, playGameTone } from './utils/audioUtils.js';
    import { randomChoice, playSound } from '../backend/utils/index.js';

    export let score;
    export let totalQuestions;

    const dispatch = createEventDispatcher();
    let synth;

    $: displayScore = Math.round(score * (100 / totalQuestions));

    onMount(() => {
        synth = createSynth();
        playGameTone(synth, 'finished');
        setTimeout(() => playSound(getMotivationalMessage()), 500);
    });

    function getMotivationalMessage() {
        return randomChoice([
            `Hebat, kamu dapat ${displayScore} poin! Terus berlatih ya!`,
            `Luar biasa! Skor kamu ${displayScore}. Coba lagi yuk!`,
            `Keren! Kamu berhasil mengumpulkan ${displayScore} poin. Semangat!`,
        ]);
    }

    function goBack() {
        dispatch('switch', { screen: 'setup' });
    }

    function playAgain() {
        dispatch('switch', { screen: 'game' });
    }
</script>

<div class="card text-center">
    <h2 class="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">Latihan Selesai!</h2>
    <p class="text-base sm:text-lg text-gray-700 mb-4 sm:mb-6">Skor akhir kamu adalah:</p>
    <p class="text-4xl sm:text-5xl md:text-6xl font-bold text-green-600 mb-6 sm:mb-8">{displayScore}</p>
    <div class="flex flex-col items-center">
        <button on:click={playAgain} class="btn-primary mb-4 w-full max-w-xs">Main Lagi</button>
        <button on:click={goBack} class="text-gray-600 hover:text-gray-800 font-semibold mt-2">Kembali</button>
    </div>
</div>
