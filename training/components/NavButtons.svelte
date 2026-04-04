<script>
    export let onPrev;
    export let onNext;
</script>

<div class="flex justify-center gap-3 sm:gap-4">
    <button on:click={onPrev} class="bg-blue-500 text-white font-bold text-2xl sm:text-3xl w-16 sm:w-20 md:w-24 h-12 sm:h-14 md:h-16 rounded-xl sm:rounded-2xl hover:bg-blue-600 transition shadow-md">&larr;</button>
    <button on:click={onNext} class="bg-blue-500 text-white font-bold text-2xl sm:text-3xl w-16 sm:w-20 md:w-24 h-12 sm:h-14 md:h-16 rounded-xl sm:rounded-2xl hover:bg-blue-600 transition shadow-md">&rarr;</button>
</div>
