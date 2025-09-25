<script lang="ts">
  import { theme } from '../lib/stores';
  import { onMount } from 'svelte';

  let mounted = false;

  onMount(() => {
    mounted = true;
    
    // Check for saved theme preference or default to dark
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      theme.set(savedTheme);
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      theme.set(prefersDark ? 'dark' : 'light');
    }
  });

  function toggleTheme() {
    theme.toggle();
  }

  $: if (mounted) {
    // Apply theme to document
    if ($theme === 'light') {
      document.documentElement.classList.add('light-theme');
      document.documentElement.classList.remove('dark-theme');
    } else {
      document.documentElement.classList.add('dark-theme');
      document.documentElement.classList.remove('light-theme');
    }
    
    // Save theme to localStorage
    localStorage.setItem('theme', $theme);
  }
</script>

<button 
  class="theme-switch {$theme}"
  on:click={toggleTheme}
  title={$theme === 'dark' ? 'Alternar para tema claro' : 'Alternar para tema escuro'}
>
  <div class="switch-track">
    <div class="switch-thumb">
      <div class="switch-icon">
        {#if $theme === 'dark'}
          <ion-icon name="moon"></ion-icon>
        {:else}
          <ion-icon name="sunny"></ion-icon>
        {/if}
      </div>
    </div>
  </div>
  
  <div class="switch-bg-effects">
    <div class="bg-gradient-1"></div>
    <div class="bg-gradient-2"></div>
    <div class="bg-gradient-3"></div>
  </div>
</button>

<style>
  .theme-switch {
    position: relative;
    width: 4rem;
    height: 2rem;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    overflow: hidden;
    border-radius: 2rem;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .switch-track {
    position: relative;
    width: 100%;
    height: 100%;
    background: rgba(75, 85, 99, 0.3);
    border: 0.125rem solid rgba(75, 85, 99, 0.5);
    border-radius: 2rem;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    overflow: hidden;
  }

  .switch-thumb {
    position: absolute;
    top: 0.125rem;
    left: 0.125rem;
    width: 1.5rem;
    height: 1.5rem;
    background: linear-gradient(135deg, #8B5CF6, #EC4899);
    border-radius: 50%;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0.25rem 0.75rem rgba(139, 92, 246, 0.4);
  }

  .switch-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
  }

  .switch-icon ion-icon {
    font-size: 0.875rem;
    color: white;
    transition: all 0.3s ease;
  }

  /* Light theme state */
  .theme-switch.light .switch-track {
    background: linear-gradient(135deg, rgba(0, 122, 255, 0.1), rgba(88, 86, 214, 0.1));
    border-color: rgba(0, 122, 255, 0.3);
  }

  .theme-switch.light .switch-thumb {
    transform: translateX(2rem);
    background: linear-gradient(135deg, #007AFF, #5856D6);
    box-shadow: 0 0.25rem 0.75rem rgba(0, 122, 255, 0.4);
  }

  /* Background effects */
  .switch-bg-effects {
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0.6;
  }

  .bg-gradient-1,
  .bg-gradient-2,
  .bg-gradient-3 {
    position: absolute;
    border-radius: 50%;
    filter: blur(0.5rem);
    transition: all 0.4s ease;
  }

  .bg-gradient-1 {
    top: -0.5rem;
    left: -0.5rem;
    width: 1.5rem;
    height: 1.5rem;
    background: radial-gradient(circle, #8B5CF6 0%, transparent 70%);
  }

  .bg-gradient-2 {
    bottom: -0.5rem;
    right: -0.5rem;
    width: 1.5rem;
    height: 1.5rem;
    background: radial-gradient(circle, #EC4899 0%, transparent 70%);
  }

  .bg-gradient-3 {
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 1rem;
    height: 1rem;
    background: radial-gradient(circle, #06B6D4 0%, transparent 70%);
  }

  /* Light theme background effects */
  .theme-switch.light .bg-gradient-1 {
    background: radial-gradient(circle, #007AFF 0%, transparent 70%);
  }

  .theme-switch.light .bg-gradient-2 {
    background: radial-gradient(circle, #5856D6 0%, transparent 70%);
  }

  .theme-switch.light .bg-gradient-3 {
    background: radial-gradient(circle, #32ADE6 0%, transparent 70%);
  }

  /* Hover effects */
  .theme-switch:hover {
    transform: scale(1.05);
  }

  .theme-switch:hover .switch-thumb {
    transform: scale(1.1) translateX(0);
    box-shadow: 0 0.5rem 1.5rem rgba(139, 92, 246, 0.6);
  }

  .theme-switch.light:hover .switch-thumb {
    transform: scale(1.1) translateX(2rem);
    box-shadow: 0 0.5rem 1.5rem rgba(0, 122, 255, 0.6);
  }

  .theme-switch:hover .switch-icon ion-icon {
    transform: rotate(15deg);
  }

  /* Active state */
  .theme-switch:active {
    transform: scale(0.95);
  }

  /* Focus state for accessibility */
  .theme-switch:focus {
    outline: none;
    box-shadow: 0 0 0 0.125rem rgba(139, 92, 246, 0.5);
  }

  .theme-switch.light:focus {
    box-shadow: 0 0 0 0.125rem rgba(0, 122, 255, 0.5);
  }
</style>