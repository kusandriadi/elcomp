
<script>
    import { onMount, onDestroy, createEventDispatcher } from 'svelte';
    import { generateQuestion, checkAnswer, updateScore } from '../../../backend/math/index.js';
    import QuestionTimer from '../../QuestionTimer.svelte';
    import NextQuestion from '../../NextQuestion.svelte';
    import GameHeader from '../../components/GameHeader.svelte';
    import BackButton from '../../components/BackButton.svelte';
    import { GAME_CONSTANTS } from '../../utils/constants.js';
    import { createSynth, disposeSynth, playGameTone } from '../../utils/audioUtils.js';

    export let level;
    export let operation;
    export let useTimer = true;

    const dispatch = createEventDispatcher();

    let score = 0;
    let questionNumber = 1;
    const totalQuestions = GAME_CONSTANTS.TOTAL_QUESTIONS;
    let question = { text: '', answer: 0 };
    let userAnswer = '';
    let isCorrect = null;
    let synth;

    // References to components
    let inputElement;
    let questionTimer;
    let nextQuestionComponent;

    onMount(() => {
        synth = createSynth();
        generateNewQuestion();
        if (useTimer) {
            questionTimer?.startQuestionTimer();
        }
        inputElement?.focus();

        // Register callbacks with NextQuestion component
        nextQuestionComponent?.registerCallbacks({
            resetAnswer: () => {
                userAnswer = '';
                isCorrect = null;
            },
            generateQuestion: generateNewQuestion
        });
    });

    onDestroy(() => disposeSynth(synth));

    function handleTimerTimeout() {
        playGameTone(synth, 'incorrect');
        nextQuestionComponent?.moveToNextQuestion();
    }

    function generateNewQuestion() {
        question = generateQuestion(operation, level);
    }

    function submitAnswer() {
        if (userAnswer === '') return;

        const isAnswerCorrect = checkAnswer(userAnswer, question.answer, operation);
        score = updateScore(score, isAnswerCorrect);
        isCorrect = isAnswerCorrect;
        playGameTone(synth, isAnswerCorrect ? 'correct' : 'incorrect');
        nextQuestionComponent?.moveToNextQuestion();
    }

    function handleNextQuestion(event) {
        questionNumber = event.detail.questionNumber;
    }

    function goBack() {
        dispatch('switch', { screen: 'setup' });
    }
</script>

<!-- NextQuestion component - handles question navigation logic -->
<NextQuestion
        bind:this={nextQuestionComponent}
        bind:questionNumber
        {totalQuestions}
        {score}
        {questionTimer}
        {useTimer}
        {inputElement}
        gameType="math"
        isGameOver={false}
        on:switch={(e) => dispatch('switch', e.detail)}
        on:nextQuestion={handleNextQuestion} />

<div class="card card-lg text-center animate-fade-in">
    <GameHeader {questionNumber} {totalQuestions} {score} />

    {#if useTimer}
        <div class="mb-4 sm:mb-6">
            <QuestionTimer
                    bind:this={questionTimer}
                    duration={GAME_CONSTANTS.TIMER_DURATION}
                    on:timeout={handleTimerTimeout} />
        </div>
    {/if}

    <!-- Question Display - Mobile Responsive -->
    <div class="mb-4 sm:mb-6 md:mb-8 p-4 sm:p-6 rounded-2xl sm:rounded-3xl" style="background: var(--fun-gradient);">
        <p class="question-display">{question.text}</p>
    </div>

    <!-- Answer Form - Mobile Optimized -->
    <form on:submit|preventDefault={submitAnswer} class="flex flex-col gap-3 sm:gap-4 mb-6 sm:mb-8">
        <input
                type="number"
                step={['desimal', 'pecahan', 'persen'].includes(operation) ? '0.01' : '1'}
                bind:this={inputElement}
                bind:value={userAnswer}
                class="input-field w-full"
                class:input-correct={isCorrect === true}
                class:input-incorrect={isCorrect === false}
                placeholder="Masukkan jawabanmu... ✨"
                autocomplete="off">
        <button type="submit" class="btn-success flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 w-full sm:w-auto mx-auto">
            <div class="text-lg sm:text-xl">✅</div>
            <span class="text-base sm:text-lg">Cek Jawaban!</span>
        </button>
    </form>

    <BackButton onClick={goBack} />
</div>
