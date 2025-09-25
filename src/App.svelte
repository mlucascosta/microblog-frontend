<script lang="ts">
  import { currentPage, selectedPost, isAdmin, isLoggedIn, theme } from './lib/stores';
  import Header from './components/Header.svelte';
  import Footer from './components/Footer.svelte';
  import Home from './pages/Home.svelte';
  import About from './pages/About.svelte';
  import Contact from './pages/Contact.svelte';
  import Search from './pages/Search.svelte';
  import PostDetail from './components/PostDetail.svelte';
  import AdminDashboard from './admin/AdminDashboard.svelte';
  import AdminLogin from './components/AdminLogin.svelte';
  import { onMount } from 'svelte';

  $: currentComponent = getCurrentComponent($currentPage, $selectedPost, $isAdmin, $isLoggedIn);

  function getCurrentComponent(page: string, post: any, admin: boolean, loggedIn: boolean) {
    if (page === 'post' && post) {
      return { component: PostDetail, props: { post } };
    }

    if (page === 'admin') {
      if (admin && loggedIn) {
        return { component: AdminDashboard, props: {} };
      } else {
        return { component: AdminLogin, props: {} };
      }
    }
    
    switch (page) {
      case 'about':
        return { component: About, props: {} };
      case 'contact':
        return { component: Contact, props: {} };
      case 'search':
        return { component: Search, props: {} };
      default:
        return { component: Home, props: {} };
    }
  }

  onMount(() => {
    // Apply initial theme on mount
    document.documentElement.classList.remove('light-theme', 'dark-theme');
    
    if ($theme === 'light') {
      document.documentElement.classList.add('light-theme');
    } else {
      document.documentElement.classList.add('dark-theme');
    }
    
    // Subscribe to theme changes
    const unsubscribe = theme.subscribe(currentTheme => {
      document.documentElement.classList.remove('light-theme', 'dark-theme');
      
      if (currentTheme === 'light') {
        document.documentElement.classList.add('light-theme');
      } else {
        document.documentElement.classList.add('dark-theme');
      }
    });
    
    return unsubscribe;
  });
</script>

<div class="min-h-screen" style="background: var(--bg-primary)">
  <Header />
  
  <main class="relative">
    <svelte:component this={currentComponent.component} {...currentComponent.props} />
  </main>
  
  <Footer />
</div>

<!-- Ion Icons Script -->
<svelte:head>
  <script type="module" src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.esm.js"></script>
  <script nomodule src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js"></script>
  <title>O Reduto - Reflexões Digitais</title>
  <meta name="description" content="Um espaço digital para reflexões sobre tecnologia, design e arte. Onde o minimalismo encontra o vaporwave." />
</svelte:head>