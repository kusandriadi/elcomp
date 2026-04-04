<script>
  import SpeakerIcon from './SpeakerIcon.svelte';
  
  export let text = '';
  export let onClick = () => {};
  export let className = 'absolute bottom-2 right-2 sm:bottom-3 sm:right-3 bg-green-500 text-white w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full hover:bg-green-600 transition shadow-md flex items-center justify-center transform hover:scale-110';
</script>

<button 
  on:click={() => onClick(text)} 
  class={className}
  title="Putar suara"
>
  <SpeakerIcon />
</button>