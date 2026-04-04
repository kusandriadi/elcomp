<script>
    export let onPrev;
    export let onNext;
</script>

<div class="flex justify-center gap-3 sm:gap-4">
    <button on:click={onPrev} class="bg-blue-500 text-white font-bold text-2xl sm:text-3xl w-20 sm:w-24 md:w-28 h-14 sm:h-16 md:h-18 rounded-xl sm:rounded-2xl hover:bg-blue-600 transition shadow-md">&larr;</button>
    <button on:click={onNext} class="bg-blue-500 text-white font-bold text-2xl sm:text-3xl w-20 sm:w-24 md:w-28 h-14 sm:h-16 md:h-18 rounded-xl sm:rounded-2xl hover:bg-blue-600 transition shadow-md">&rarr;</button>
</div>
