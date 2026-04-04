<script>
    import { onMount, createEventDispatcher } from 'svelte';
    import { getLettersData, initializeLetterGame, playSound, getNextItem, getPreviousItem } from '../../../backend/read/index.js';
    import AudioButton from '../../components/AudioButton.svelte';
    import NavButtons from '../../components/NavButtons.svelte';
    
    const dispatch = createEventDispatcher();

    let letters = [];
    let shuffledLetters = [];
    let currentIndex = 0;
    let currentLetter = '';

    onMount(() => {
        letters = getLettersData();
        const gameState = initializeLetterGame(letters);
        shuffledLetters = gameState.shuffledLetters;
        currentIndex = gameState.currentIndex;
        currentLetter = gameState.currentLetter;
    });

    function changeLetter(direction) {
        const result = direction === 'prev'
            ? getPreviousItem(letters, shuffledLetters, currentIndex)
            : getNextItem(letters, shuffledLetters, currentIndex);
        currentLetter = result.item;
        shuffledLetters = result.newShuffledItems;
        currentIndex = result.newIndex;
    }

    function goBack() {
        dispatch('switch', { screen: 'setup' });
    }
</script>

<div class="card text-center">
    <h2 class="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">Mengenal Huruf</h2>

    <div class="relative bg-sky-200 w-48 sm:w-56 md:w-64 h-36 sm:h-40 md:h-48 mx-auto flex items-center justify-center rounded-2xl sm:rounded-3xl mb-4 sm:mb-6">
        <span class="text-6xl sm:text-7xl md:text-8xl font-bold text-sky-800">{currentLetter.toUpperCase()}{currentLetter.toLowerCase()}</span>
        <AudioButton text={currentLetter} onClick={playSound} />
    </div>

    <NavButtons onPrev={() => changeLetter('prev')} onNext={() => changeLetter('next')} />

    <button on:click={goBack} class="mt-4 sm:mt-8 py-3 px-6 text-gray-600 hover:text-gray-800 font-semibold">Kembali</button>
</div>