<script lang="ts">
  import { currentPage, isAdmin } from '../lib/stores';
  import ThemeSwitch from '../components/ThemeSwitch.svelte';

  let mobileMenuOpen = false;

  function setPage(page: string) {
    currentPage.set(page);
    mobileMenuOpen = false;
  }

  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }

  function goToAdmin() {
    currentPage.set('admin');
    mobileMenuOpen = false;
  }
</script>

<header class="site-header">
  <div class="header-container">
    <!-- Logo -->
    <button on:click={() => setPage('home')} class="header-logo">
      <div class="logo-icon">
        <ion-icon name="diamond-outline"></ion-icon>
      </div>
      <div class="logo-text">
        <span class="logo-title">O Reduto</span>
        <span class="logo-subtitle">Digital</span>
      </div>
    </button>

    <!-- Desktop Navigation -->
    <nav class="desktop-nav">
      <button 
        on:click={() => setPage('home')} 
        class="nav-item {$currentPage === 'home' ? 'nav-active' : ''}"
      >
        Início
      </button>
      <button 
        on:click={() => setPage('about')} 
        class="nav-item {$currentPage === 'about' ? 'nav-active' : ''}"
      >
        Sobre
      </button>
      <button 
        on:click={() => setPage('search')} 
        class="nav-item {$currentPage === 'search' ? 'nav-active' : ''}"
      >
        Buscar
      </button>
      <button 
        on:click={() => setPage('contact')} 
        class="nav-item {$currentPage === 'contact' ? 'nav-active' : ''}"
      >
        Contato
      </button>
    </nav>

    <!-- Header Actions -->
    <div class="header-actions">
      <ThemeSwitch />
      
      <button on:click={goToAdmin} class="admin-button" title="Área Administrativa">
        <ion-icon name="settings-outline"></ion-icon>
      </button>

      <!-- Mobile Menu Toggle -->
      <button class="mobile-menu-toggle" on:click={toggleMobileMenu}>
        <ion-icon name={mobileMenuOpen ? 'close-outline' : 'menu-outline'}></ion-icon>
      </button>
    </div>
  </div>

  <!-- Mobile Navigation -->
  <div class="mobile-nav {mobileMenuOpen ? 'mobile-nav-open' : ''}">
    <div class="mobile-nav-content">
      <button 
        on:click={() => setPage('home')} 
        class="mobile-nav-item {$currentPage === 'home' ? 'mobile-nav-active' : ''}"
      >
        <ion-icon name="home-outline"></ion-icon>
        <span>Início</span>
      </button>
      <button 
        on:click={() => setPage('about')} 
        class="mobile-nav-item {$currentPage === 'about' ? 'mobile-nav-active' : ''}"
      >
        <ion-icon name="information-circle-outline"></ion-icon>
        <span>Sobre</span>
      </button>
      <button 
        on:click={() => setPage('search')} 
        class="mobile-nav-item {$currentPage === 'search' ? 'mobile-nav-active' : ''}"
      >
        <ion-icon name="search-outline"></ion-icon>
        <span>Buscar</span>
      </button>
      <button 
        on:click={() => setPage('contact')} 
        class="mobile-nav-item {$currentPage === 'contact' ? 'mobile-nav-active' : ''}"
      >
        <ion-icon name="mail-outline"></ion-icon>
        <span>Contato</span>
      </button>
      <button on:click={goToAdmin} class="mobile-nav-item">
        <ion-icon name="settings-outline"></ion-icon>
        <span>Admin</span>
      </button>
    </div>
  </div>

  <!-- Header Background -->
  <div class="header-bg">
    <div class="bg-gradient-1"></div>
    <div class="bg-gradient-2"></div>
  </div>
</header>

<style>
  .site-header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 50;
    background: rgba(26, 26, 35, 0.95);
    backdrop-filter: blur(1rem);
    border-bottom: 1px solid rgba(139, 92, 246, 0.2);
    transition: all 0.3s ease;
  }

  :root.light-theme .site-header {
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(1.5rem);
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  }

  .header-container {
    max-width: 75rem;
    margin: 0 auto;
    padding: 1rem 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;
    z-index: 2;
  }

  /* Logo */
  .header-logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    background: none;
    border: none;
    cursor: pointer;
    transition: transform 0.3s ease;
  }

  .header-logo:hover {
    transform: scale(1.05);
  }

  .logo-icon {
    width: 2.5rem;
    height: 2.5rem;
    background: linear-gradient(135deg, #8B5CF6, #EC4899);
    border-radius: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0.25rem 0.75rem rgba(139, 92, 246, 0.3);
  }

  :root.light-theme .logo-icon {
    background: linear-gradient(135deg, #007AFF, #5856D6);
    box-shadow: 0 0.25rem 0.75rem rgba(0, 122, 255, 0.2);
  }

  .logo-icon ion-icon {
    font-size: 1.25rem;
    color: white;
  }

  .logo-text {
    display: flex;
    flex-direction: column;
  }

  .logo-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: white;
    font-family: 'Source Serif Pro', serif;
    line-height: 1;
  }

  :root.light-theme .logo-title {
    color: #1D1D1F;
  }

  .logo-subtitle {
    font-size: 0.75rem;
    color: #9ca3af;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  :root.light-theme .logo-subtitle {
    color: #8E8E93;
  }

  /* Desktop Navigation */
  .desktop-nav {
    display: none;
    align-items: center;
    gap: 2rem;
  }

  @media (min-width: 48rem) {
    .desktop-nav {
      display: flex;
    }
  }

  .nav-item {
    background: none;
    border: none;
    color: #d1d5db;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    transition: all 0.3s ease;
    position: relative;
  }

  :root.light-theme .nav-item {
    color: #424245;
  }

  .nav-item:hover {
    color: white;
    background: rgba(139, 92, 246, 0.1);
  }

  :root.light-theme .nav-item:hover {
    color: #007AFF;
    background: rgba(0, 122, 255, 0.1);
  }

  .nav-active {
    color: white;
    background: rgba(139, 92, 246, 0.2);
  }

  :root.light-theme .nav-active {
    color: #007AFF;
    background: rgba(0, 122, 255, 0.15);
  }

  /* Header Actions */
  .header-actions {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .admin-button {
    width: 2.5rem;
    height: 2.5rem;
    background: rgba(75, 85, 99, 0.3);
    border: 1px solid rgba(75, 85, 99, 0.5);
    border-radius: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .admin-button:hover {
    background: rgba(139, 92, 246, 0.2);
    border-color: rgba(139, 92, 246, 0.5);
  }

  :root.light-theme .admin-button {
    background: rgba(0, 0, 0, 0.05);
    color: #007AFF;
    background: rgba(0, 122, 255, 0.15);
  }

  /* Header Actions */
  .header-actions {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .admin-button {
    width: 2.5rem;
  }
  :root.light-theme .mobile-menu-toggle ion-icon {
    color: #1D1D1F;
  }

  .mobile-nav-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    background: none;
    border: none;
    color: #d1d5db;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    border-radius: 0.5rem;
    transition: all 0.3s ease;
    text-align: left;
  }

  :root.light-theme .mobile-nav-item {
    color: #424245;
  }

  .mobile-nav-item:hover {
    color: white;
    background: rgba(139, 92, 246, 0.1);
  }

  :root.light-theme .mobile-nav-item:hover {
    color: #007AFF;
    background: rgba(0, 122, 255, 0.1);
  }

  .mobile-nav-active {
    color: white;
    background: rgba(139, 92, 246, 0.2);
  }

  :root.light-theme .mobile-nav-active {
    color: #007AFF;
    background: rgba(0, 122, 255, 0.15);
  }

  .mobile-menu-toggle {
    width: 2.5rem;
    height: 2.5rem;
    background: none;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    border-radius: 0.5rem;
  }

  @media (min-width: 48rem) {
    .mobile-menu-toggle {
      display: none;
    }
  }

  .mobile-menu-toggle:hover {
    background: rgba(139, 92, 246, 0.1);
  }

  :root.light-theme .mobile-menu-toggle:hover {
    background: rgba(0, 122, 255, 0.1);
  }

  .mobile-menu-toggle ion-icon {
    font-size: 1.25rem;
    color: var(--text-primary);
    transition: color 0.3s ease;
  }

  /* Mobile Navigation */
  .mobile-nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: rgba(26, 26, 35, 0.98);
    backdrop-filter: blur(1rem);
    border-bottom: 1px solid rgba(139, 92, 246, 0.2);
    transform: translateY(-100%);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
  }

  :root.light-theme .mobile-nav {
    background: rgba(255, 255, 255, 0.98);
    border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  }

  .mobile-nav-open {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }

  .mobile-nav-content {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .mobile-nav-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    background: none;
    border: none;
    color: var(--text-secondary);
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    border-radius: 0.5rem;
    transition: all 0.3s ease;
    text-align: left;
  }

  .mobile-nav-item:hover {
    color: var(--text-primary);
    background: rgba(139, 92, 246, 0.1);
  }

  :root.light-theme .mobile-nav-item:hover {
    color: #007AFF;
    background: rgba(0, 122, 255, 0.1);
  }

  .mobile-nav-active {
    color: var(--text-primary);
    background: rgba(139, 92, 246, 0.2);
  }

  :root.light-theme .mobile-nav-active {
    color: #007AFF;
    background: rgba(0, 122, 255, 0.15);
  }

  .mobile-nav-item ion-icon {
    font-size: 1.125rem;
  }

  /* Background Effects */
  .header-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0.3;
  }

  .bg-gradient-1,
  .bg-gradient-2 {
    position: absolute;
    border-radius: 50%;
    filter: blur(2rem);
  }

  .bg-gradient-1 {
    top: -1rem;
    left: -3rem;
    width: 8rem;
    height: 8rem;
    background: radial-gradient(circle, #8B5CF6 0%, transparent 70%);
  }

  .bg-gradient-2 {
    top: -1rem;
    right: -3rem;
    width: 10rem;
    height: 10rem;
    background: radial-gradient(circle, #EC4899 0%, transparent 70%);
  }

  :root.light-theme .bg-gradient-1 {
    background: radial-gradient(circle, #007AFF 0%, transparent 70%);
  }

  :root.light-theme .bg-gradient-2 {
    background: radial-gradient(circle, #5856D6 0%, transparent 70%);
  }
</style>