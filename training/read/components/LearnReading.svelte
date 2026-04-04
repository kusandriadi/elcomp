<script>
    import { onMount, createEventDispatcher } from 'svelte';
    import { getReadingWords, initializeReadingGame, playSound, shuffle, getPreviousItem } from '../../../backend/read/index.js';
    import AudioButton from '../../components/AudioButton.svelte';
    import NavButtons from '../../components/NavButtons.svelte';
    import { READING_LEVELS } from '../../utils/constants.js';
    
    const dispatch = createEventDispatcher();

    let readingLevel = 'level1';
    let readingWords = {};
    let shuffledWords = {};
    let wordIndices = {};
    let currentWord = '';

    onMount(() => {
        readingWords = getReadingWords();
        const gameState = initializeReadingGame(readingWords, readingLevel);
        shuffledWords = gameState.shuffledWords;
        wordIndices = gameState.wordIndices;
        currentWord = gameState.currentWord;
    });

    function changeWord(direction) {
        let currentIndex = wordIndices[readingLevel];

        if (direction === 'prev') {
            currentIndex--;
            if (currentIndex < 0) {
                currentIndex = shuffledWords[readingLevel].length - 1;
            }
        } else {
            currentIndex++;
            if (currentIndex >= shuffledWords[readingLevel].length) {
                currentIndex = 0;
                shuffledWords[readingLevel] = shuffle([...readingWords[readingLevel]]);
            }
        }

        wordIndices[readingLevel] = currentIndex;
        currentWord = shuffledWords[readingLevel][currentIndex];
    }

    function goBack() {
        dispatch('switch', { screen: 'setup' });
    }
</script>

<div class="card text-center">
    <h2 class="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">Belajar Membaca</h2>
    <select bind:value={readingLevel} on:change={() => changeWord('next')} class="form-select mb-4 sm:mb-6 w-full max-w-xs mx-auto">
        {#each READING_LEVELS as level}
            <option value={level.value}>{level.label}</option>
        {/each}
    </select>

    <div class="relative bg-green-200 p-3 sm:p-4 rounded-2xl sm:rounded-3xl mb-4 sm:mb-6 flex items-center justify-center min-h-[120px] sm:min-h-[150px]">
        <p class="text-3xl sm:text-4xl md:text-5xl font-bold text-green-800 break-words px-3 sm:px-4">{currentWord}</p>
        <AudioButton text={currentWord} onClick={playSound} />
    </div>

    <NavButtons onPrev={() => changeWord('prev')} onNext={() => changeWord('next')} />

    <button on:click={goBack} class="mt-4 sm:mt-8 py-3 px-6 text-gray-600 hover:text-gray-800 font-semibold block w-full">Kembali</button>
</div>