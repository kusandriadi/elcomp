<script>
    import { onMount, onDestroy, createEventDispatcher } from 'svelte';
    import { getTypingWords, initializeTypingGame, checkTypingAnswer, shuffle } from '../../../backend/read/index.js';
    import QuestionTimer from '../../QuestionTimer.svelte';
    import NextQuestion from '../../NextQuestion.svelte';
    import GameHeader from '../../components/GameHeader.svelte';
    import BackButton from '../../components/BackButton.svelte';
    import { GAME_CONSTANTS } from '../../utils/constants.js';
    import { createSynth, disposeSynth, playGameTone } from '../../utils/audioUtils.js';
    import { navigateToPage } from '../../utils/navigation.js';

    const dispatch = createEventDispatcher();

    let typingWord = '';
    let userInput = '';
    let typingScore = 0;
    let isTypingCorrect = null;
    let synth;
    let questionNumber = 1;
    const totalQuestions = GAME_CONSTANTS.TOTAL_QUESTIONS;
    let isGameOver = false;

    // References to components
    let questionTimer;
    let nextQuestionComponent;
    let inputElement;

    let words = [];
    let shuffledWords = [];
    let wordIndex = 0;

    onMount(() => {
        synth = createSynth();

        words = getTypingWords();
        const gameState = initializeTypingGame(words, totalQuestions);
        shuffledWords = gameState.shuffledWords;
        wordIndex = gameState.wordIndex;
        typingWord = gameState.currentWord;
        typingScore = gameState.score;

        questionTimer?.startQuestionTimer();
        inputElement?.focus();

        // Register callbacks with NextQuestion component
        nextQuestionComponent?.registerCallbacks({
            resetAnswer: () => {
                userInput = '';
                isTypingCorrect = null;
            },
            nextWord: nextTypingWord
        });
    });

    onDestroy(() => disposeSynth(synth));

    function nextTypingWord() {
        if (wordIndex >= shuffledWords.length) {
            wordIndex = 0;
            shuffledWords = shuffle(words);
        }
        typingWord = shuffledWords[wordIndex];
        wordIndex++;
    }

    function submitAnswer() {
        if (!userInput) return;

        const result = checkTypingAnswer(userInput, typingWord, typingScore);
        isTypingCorrect = result.isCorrect;
        typingScore = result.newScore;
        playGameTone(synth, result.isCorrect ? 'correct' : 'incorrect');
        nextQuestionComponent?.moveToNextQuestion();
    }

    function handleTimerTimeout() {
        playGameTone(synth, 'incorrect');
        nextQuestionComponent?.moveToNextQuestion();
    }

    function handleNextQuestion(event) {
        questionNumber = event.detail.questionNumber;
    }

    function goBack() {
        navigateToPage('reading', '/elcomp/read');
    }
</script>

<!-- NextQuestion component - handles question navigation logic -->
<NextQuestion
        bind:this={nextQuestionComponent}
        bind:questionNumber
        {totalQuestions}
        score={typingScore}
        {questionTimer}
        useTimer={true}
        {inputElement}
        gameType="typing"
        {isGameOver}
        on:switch={(e) => dispatch('switch', e.detail)}
        on:nextQuestion={handleNextQuestion} />

<div class="card card-lg text-center animate-fade-in">
    <GameHeader
        {questionNumber}
        {totalQuestions}
        score={typingScore}
        emoji="⌨️"
        label="Kata"
        scoreEmoji="🏆"
        gradientFrom="from-pink-50"
        gradientTo="to-blue-50" />

    <div class="mb-4 sm:mb-6">
        <QuestionTimer
                bind:this={questionTimer}
                duration={GAME_CONSTANTS.TIMER_DURATION}
                on:timeout={handleTimerTimeout} />
    </div>

    <!-- Word Display - Mobile Responsive -->
    <div class="mb-4 sm:mb-6 md:mb-8 p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl" style="background: var(--fun-gradient);">
        <div class="text-sm sm:text-base md:text-lg lg:text-xl mb-2 sm:mb-4 font-bold" style="font-family: 'Fredoka', 'Poppins', sans-serif; color: #6b7280;">
            Ketik kata ini: 👇
        </div>
        <p class="question-display font-bold" style="font-family: 'Fredoka', 'Poppins', sans-serif;">{typingWord}</p>
    </div>

    <!-- Typing Form - Mobile Optimized -->
    <form on:submit|preventDefault={submitAnswer} class="flex flex-col gap-3 sm:gap-4 mb-6 sm:mb-8">
        <input type="text" bind:this={inputElement} bind:value={userInput}
               class="input-field w-full"
               class:input-correct={isTypingCorrect === true}
               class:input-incorrect={isTypingCorrect === false}
               placeholder="Ketik di sini... ✨"
               autocomplete="off">
        <button type="submit" class="btn-success flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 w-full sm:w-auto mx-auto">
            <div class="text-lg sm:text-xl">⚡</div>
            <span class="text-base sm:text-lg">Kirim!</span>
        </button>
    </form>

    <BackButton onClick={goBack} />
</div>
