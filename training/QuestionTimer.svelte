
<script>
    import { createEventDispatcher, onDestroy } from 'svelte';

    const dispatch = createEventDispatcher();

    export let duration = 20; // Timer duration in seconds
    export let autoStart = false; // Whether to start automatically

    let timer = duration;
    let countdown;
    let isActive = false;

    export function startQuestionTimer() {
        timer = duration;
        clearInterval(countdown);
        isActive = true;
        countdown = setInterval(() => {
            timer--;
            if (timer <= 0) {
                clearInterval(countdown);
                isActive = false;
                dispatch('timeout');
            }
        }, 1000);
    }

    export function stopTimer() {
        clearInterval(countdown);
        isActive = false;
    }

    export function resetTimer() {
        clearInterval(countdown);
        timer = duration;
        isActive = false;
    }

    onDestroy(() => {
        clearInterval(countdown);
    });

    // Auto start if requested
    if (autoStart) {
        startQuestionTimer();
    }
</script>

<div class="timer-container mb-4 sm:mb-6">
    {#each {length: duration} as _, i}
        <div class="timer-dot" class:active={i < timer} class:inactive={i >= timer}></div>
    {/each}
</div>