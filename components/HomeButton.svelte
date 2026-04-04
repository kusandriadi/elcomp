<script>
  const ALLOWED_GRADIENTS = [
    'var(--primary-gradient)',
    'var(--success-gradient)',
    'var(--purple-gradient)',
    'var(--warning-gradient)',
    'var(--orange-gradient)',
  ];

  export let gradient = 'var(--primary-gradient)';
  export let onClick = () => {};

  $: safeGradient = ALLOWED_GRADIENTS.includes(gradient) ? gradient : 'var(--primary-gradient)';
</script>

<button
  on:click={onClick}
  class="fixed bottom-4 right-4 z-50 text-white font-bold p-3 sm:p-4 rounded-full shadow-xl transition-all duration-300 hover:shadow-2xl flex items-center justify-center min-w-[3rem] min-h-[3rem]"
  style="background: {safeGradient}; border: 2px solid rgba(255, 255, 255, 0.3);"
  title="Kembali ke Menu Utama"
>
  <div class="text-xl sm:text-2xl">🏠</div>
</button>