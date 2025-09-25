<script lang="ts">
  import { adminCurrentPage, posts, isAdmin, isLoggedIn } from '../lib/stores';
  import Dashboard from './pages/Dashboard.svelte';
  import PostsList from './pages/PostsList.svelte';
  import PostEditor from './pages/PostEditor.svelte';
  import CommentsList from './pages/CommentsList.svelte';
  import ScheduledPosts from './pages/ScheduledPosts.svelte';
  import DeletedPosts from './pages/DeletedPosts.svelte';

  let sidebarOpen = false;

  function toggleSidebar() {
    sidebarOpen = !sidebarOpen;
  }

  function logout() {
    if (confirm('Tem certeza que deseja sair?')) {
      isAdmin.set(false);
      isLoggedIn.set(false);
    }
  }

  $: currentComponent = getCurrentComponent($adminCurrentPage);

  function getCurrentComponent(page: string) {
    switch (page) {
      case 'posts':
        return PostsList;
      case 'editor':
        return PostEditor;
      case 'comments':
        return CommentsList;
      case 'scheduled':
        return ScheduledPosts;
      case 'deleted':
        return DeletedPosts;
      default:
        return Dashboard;
    }
  }
</script>

<div class="admin-dashboard">
  <!-- Mobile Header -->
  <div class="mobile-header">
    <button class="mobile-menu-btn" on:click={toggleSidebar}>
      <ion-icon name="menu-outline"></ion-icon>
    </button>
    <div class="mobile-logo">
      <span>Admin Panel</span>
    </div>
    <button class="mobile-logout-btn" on:click={logout}>
      <ion-icon name="log-out-outline"></ion-icon>
    </button>
  </div>

  <!-- Sidebar -->
  <aside class="admin-sidebar {sidebarOpen ? 'sidebar-open' : ''}">
    <div class="sidebar-header">
      <div class="admin-logo">
        <div class="logo-icon">
          <ion-icon name="shield-checkmark-outline"></ion-icon>
        </div>
        <div class="logo-text">
          <span class="logo-title">O Reduto</span>
          <span class="logo-subtitle">Admin</span>
        </div>
      </div>
      <button class="sidebar-close" on:click={toggleSidebar}>
        <ion-icon name="close-outline"></ion-icon>
      </button>
    </div>

    <nav class="sidebar-nav">
      <button 
        class="nav-item {$adminCurrentPage === 'dashboard' ? 'nav-active' : ''}"
        on:click={() => { adminCurrentPage.set('dashboard'); sidebarOpen = false; }}
      >
        <ion-icon name="grid-outline"></ion-icon>
        <span>Dashboard</span>
      </button>

      <button 
        class="nav-item {$adminCurrentPage === 'posts' ? 'nav-active' : ''}"
        on:click={() => { adminCurrentPage.set('posts'); sidebarOpen = false; }}
      >
        <ion-icon name="document-text-outline"></ion-icon>
        <span>Posts</span>
        <span class="nav-badge">{$posts.filter(p => p.status === 'published').length}</span>
      </button>

      <button 
        class="nav-item {$adminCurrentPage === 'editor' ? 'nav-active' : ''}"
        on:click={() => { adminCurrentPage.set('editor'); sidebarOpen = false; }}
      >
        <ion-icon name="create-outline"></ion-icon>
        <span>Novo Post</span>
      </button>

      <button 
        class="nav-item {$adminCurrentPage === 'comments' ? 'nav-active' : ''}"
        on:click={() => { adminCurrentPage.set('comments'); sidebarOpen = false; }}
      >
        <ion-icon name="chatbubbles-outline"></ion-icon>
        <span>Comentários</span>
        <span class="nav-badge">8</span>
      </button>

      <button 
        class="nav-item {$adminCurrentPage === 'scheduled' ? 'nav-active' : ''}"
        on:click={() => { adminCurrentPage.set('scheduled'); sidebarOpen = false; }}
      >
        <ion-icon name="time-outline"></ion-icon>
        <span>Agendados</span>
        <span class="nav-badge">{$posts.filter(p => p.status === 'scheduled').length}</span>
      </button>

      <button 
        class="nav-item {$adminCurrentPage === 'deleted' ? 'nav-active' : ''}"
        on:click={() => { adminCurrentPage.set('deleted'); sidebarOpen = false; }}
      >
        <ion-icon name="trash-outline"></ion-icon>
        <span>Lixeira</span>
        <span class="nav-badge">{$posts.filter(p => p.status === 'deleted').length}</span>
      </button>
    </nav>

    <div class="sidebar-footer">
      <button class="logout-btn" on:click={logout}>
        <ion-icon name="log-out-outline"></ion-icon>
        <span>Sair</span>
      </button>
    </div>
  </aside>

  <!-- Main Content -->
  <main class="admin-main">
    <div class="main-content">
      <svelte:component this={currentComponent} />
    </div>
  </main>

  <!-- Sidebar Overlay -->
  {#if sidebarOpen}
    <div class="sidebar-overlay" on:click={toggleSidebar}></div>
  {/if}
</div>

<style>
  .admin-dashboard {
    display: flex;
    min-height: 100vh;
    background: var(--bg-primary);
  }

  /* Mobile Header */
  .mobile-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem;
    background: rgba(26, 26, 35, 0.95);
    backdrop-filter: blur(1rem);
    border-bottom: 1px solid rgba(139, 92, 246, 0.2);
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
  }

  :root.light-theme .mobile-header {
    background: rgba(255, 255, 255, 0.95);
    border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  }

  @media (min-width: 64rem) {
    .mobile-header {
      display: none;
    }
  }

  .mobile-menu-btn,
  .mobile-logout-btn {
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

  .mobile-menu-btn:hover,
  .mobile-logout-btn:hover {
    background: rgba(139, 92, 246, 0.2);
    border-color: rgba(139, 92, 246, 0.5);
  }

  :root.light-theme .mobile-menu-btn,
  :root.light-theme .mobile-logout-btn {
    background: rgba(0, 0, 0, 0.05);
    border: 1px solid rgba(0, 0, 0, 0.08);
  }

  .mobile-menu-btn ion-icon,
  .mobile-logout-btn ion-icon {
    font-size: 1.125rem;
    color: #d1d5db;
  }

  :root.light-theme .mobile-menu-btn ion-icon,
  :root.light-theme .mobile-logout-btn ion-icon {
    color: #424245;
  }

  .mobile-logo span {
    font-size: 1.125rem;
    font-weight: 600;
    color: white;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .mobile-logo span {
    color: #1D1D1F;
  }

  /* Sidebar */
  .admin-sidebar {
    width: 16rem;
    background: rgba(26, 26, 35, 0.95);
    backdrop-filter: blur(1rem);
    border-right: 1px solid rgba(139, 92, 246, 0.2);
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    z-index: 200;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }

  :root.light-theme .admin-sidebar {
    background: rgba(255, 255, 255, 0.95);
    border-right: 1px solid rgba(0, 0, 0, 0.08);
  }

  @media (min-width: 64rem) {
    .admin-sidebar {
      position: relative;
      transform: translateX(0);
    }
  }

  .sidebar-open {
    transform: translateX(0);
  }

  .sidebar-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.5rem;
    border-bottom: 1px solid rgba(75, 85, 99, 0.3);
  }

  :root.light-theme .sidebar-header {
    border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  }

  .admin-logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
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
    font-size: 1.125rem;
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

  .sidebar-close {
    width: 2rem;
    height: 2rem;
    background: none;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    border-radius: 0.25rem;
    transition: all 0.3s ease;
  }

  @media (min-width: 64rem) {
    .sidebar-close {
      display: none;
    }
  }

  .sidebar-close:hover {
    background: rgba(75, 85, 99, 0.3);
  }

  .sidebar-close ion-icon {
    font-size: 1rem;
    color: #9ca3af;
  }

  /* Sidebar Navigation */
  .sidebar-nav {
    flex: 1;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .nav-item {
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

  .nav-item ion-icon {
    font-size: 1.125rem;
    flex-shrink: 0;
  }

  .nav-badge {
    margin-left: auto;
    background: linear-gradient(45deg, #8B5CF6, #EC4899);
    color: white;
    font-size: 0.75rem;
    font-weight: 600;
    padding: 0.125rem 0.5rem;
    border-radius: 9999px;
    min-width: 1.25rem;
    text-align: center;
  }

  :root.light-theme .nav-badge {
    background: linear-gradient(45deg, #007AFF, #5856D6);
  }

  /* Sidebar Footer */
  .sidebar-footer {
    padding: 1rem;
    border-top: 1px solid rgba(75, 85, 99, 0.3);
  }

  :root.light-theme .sidebar-footer {
    border-top: 1px solid rgba(0, 0, 0, 0.08);
  }

  .logout-btn {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
    padding: 0.75rem 1rem;
    background: rgba(239, 68, 68, 0.1);
    border: 1px solid rgba(239, 68, 68, 0.3);
    border-radius: 0.5rem;
    color: #fca5a5;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .logout-btn:hover {
    background: rgba(239, 68, 68, 0.2);
    color: #fecaca;
  }

  :root.light-theme .logout-btn {
    background: rgba(255, 59, 48, 0.1);
    border: 1px solid rgba(255, 59, 48, 0.2);
    color: #FF3B30;
  }

  .logout-btn ion-icon {
    font-size: 1.125rem;
  }

  /* Main Content */
  .admin-main {
    flex: 1;
    display: flex;
    flex-direction: column;
    margin-top: 4rem;
  }

  @media (min-width: 64rem) {
    .admin-main {
      margin-top: 0;
    }
  }

  .main-content {
    flex: 1;
    padding: 2rem;
    overflow-y: auto;
  }

  @media (max-width: 48rem) {
    .main-content {
      padding: 1rem;
    }
  }

  /* Sidebar Overlay */
  .sidebar-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 150;
  }

  @media (min-width: 64rem) {
    .sidebar-overlay {
      display: none;
    }
  }
</style>