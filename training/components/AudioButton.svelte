<script>
  import SpeakerIcon from './SpeakerIcon.svelte';
  
  export let text = '';
  export let onClick = () => {};
  export let className = 'absolute bottom-2 right-2 sm:bottom-3 sm:right-3 bg-green-500 text-white w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full hover:bg-green-600 transition shadow-md flex items-center justify-center transform hover:scale-110';
</script>

<button 
  on:click={() => onClick(text)} 
  class={className}
  title="Putar suara"
>
  <SpeakerIcon />
</button>