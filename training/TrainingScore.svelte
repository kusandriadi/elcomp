<script>
    import { onMount, createEventDispatcher } from 'svelte';
    import { createSynth, playGameTone } from './utils/audioUtils.js';
    import { randomChoice } from '../backend/utils/index.js';

    export let score;
    export let totalQuestions;

    const dispatch = createEventDispatcher();
    let synth;

    $: displayScore = Math.round(score * (100 / totalQuestions));

    onMount(() => {
        synth = createSynth();
        playGameTone(synth, 'finished');
        setTimeout(() => speakText(getMotivationalMessage()), 500);
    });

    function speakText(text) {
        if (!window.speechSynthesis) return;
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text.toLowerCase());
        utterance.lang = 'id-ID';
        window.speechSynthesis.speak(utterance);
    }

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
    <h2 class="text-2xl font-bold text-gray-800 mb-4">Latihan Selesai!</h2>
    <p class="text-lg text-gray-700 mb-6">Skor akhir kamu adalah:</p>
    <p class="text-6xl font-bold text-green-600 mb-8">{displayScore}</p>
    <div class="flex flex-col items-center">
        <button on:click={playAgain} class="btn-primary mb-4 w-full max-w-xs">Main Lagi</button>
        <button on:click={goBack} class="text-gray-600 hover:text-gray-800 font-semibold mt-2">Kembali</button>
    </div>
</div>
