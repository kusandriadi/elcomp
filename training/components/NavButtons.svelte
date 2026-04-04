<script>
    export let onPrev;
    export let onNext;
</script>

<div class="flex justify-center gap-4">
    <button on:click={onPrev} class="bg-blue-500 text-white font-bold text-3xl w-24 h-16 rounded-2xl hover:bg-blue-600 transition shadow-md">&larr;</button>
    <button on:click={onNext} class="bg-blue-500 text-white font-bold text-3xl w-24 h-16 rounded-2xl hover:bg-blue-600 transition shadow-md">&rarr;</button>
</div>
