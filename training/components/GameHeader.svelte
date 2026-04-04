<script>
    import { GAME_CONSTANTS } from '../utils/constants.js';

    export let questionNumber;
    export let totalQuestions;
    export let score;
    export let emoji = '📝';
    export let label = 'Soal';
    export let scoreEmoji = '🌟';
    export let gradientFrom = 'from-blue-50';
    export let gradientTo = 'to-purple-50';
</script>

<div class="flex flex-col sm:flex-row justify-between items-center mb-4 sm:mb-6 bg-gradient-to-r {gradientFrom} {gradientTo} p-3 sm:p-4 rounded-xl sm:rounded-2xl gap-2 sm:gap-0">
    <div class="flex items-center gap-2">
        <div class="text-xl sm:text-2xl flex items-center">{emoji}</div>
        <div class="text-sm sm:text-base md:text-lg font-bold text-gray-800 flex items-center" style="font-family: 'Fredoka', 'Poppins', sans-serif;">
            {label}: <span class="text-lg sm:text-xl md:text-2xl ml-1">{questionNumber}</span> / {totalQuestions}
        </div>
    </div>
    <div class="flex items-center gap-2">
        <div class="text-xl sm:text-2xl flex items-center">{scoreEmoji}</div>
        <div class="score-display text-base sm:text-lg md:text-xl flex items-center">
            {score * GAME_CONSTANTS.SCORE_DISPLAY_MULTIPLIER} poin
        </div>
    </div>
</div>
