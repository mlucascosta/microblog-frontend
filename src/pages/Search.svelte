<script lang="ts">
  import { posts } from '../lib/stores';
  import PostCard from '../components/PostCard.svelte';
  import type { Post } from '../lib/types';

  let searchQuery = '';
  let selectedCategory = '';
  let selectedAuthor = '';
  let selectedTags: string[] = [];
  let filteredPosts: Post[] = [];
  let showAutocomplete = false;
  let autocompleteResults: Post[] = [];

  // Get unique values for filters
  $: categories = [...new Set($posts.map(post => post.category))];
  $: authors = [...new Set($posts.map(post => post.author))];
  $: allTags = [...new Set($posts.flatMap(post => post.tags))];

  // Filter posts based on search criteria
  $: {
    filteredPosts = $posts.filter(post => {
      const matchesQuery = !searchQuery || 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = !selectedCategory || post.category === selectedCategory;
      const matchesAuthor = !selectedAuthor || post.author === selectedAuthor;
      const matchesTags = selectedTags.length === 0 || 
        selectedTags.some(tag => post.tags.includes(tag));

      return matchesQuery && matchesCategory && matchesAuthor && matchesTags;
    });
  }

  // Autocomplete functionality
  $: {
    if (searchQuery.length > 0) {
      autocompleteResults = $posts.filter(post =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);
      showAutocomplete = autocompleteResults.length > 0;
    } else {
      showAutocomplete = false;
      autocompleteResults = [];
    }
  }

  function selectAutocomplete(post: Post) {
    searchQuery = post.title;
    showAutocomplete = false;
  }

  function toggleTag(tag: string) {
    if (selectedTags.includes(tag)) {
      selectedTags = selectedTags.filter(t => t !== tag);
    } else {
      selectedTags = [...selectedTags, tag];
    }
  }

  function clearFilters() {
    searchQuery = '';
    selectedCategory = '';
    selectedAuthor = '';
    selectedTags = [];
  }

  function handleSearchFocus() {
    if (searchQuery.length > 0) {
      showAutocomplete = true;
    }
  }

  function handleSearchBlur() {
    // Delay hiding to allow click on autocomplete
    setTimeout(() => {
      showAutocomplete = false;
    }, 200);
  }
</script>

<section class="search-page">
  <!-- Hero Section -->
  <div class="search-hero">
    <div class="hero-background">
      <div class="hero-gradient-1"></div>
      <div class="hero-gradient-2"></div>
    </div>
    
    <div class="hero-content">
      <div class="hero-icon">
        <ion-icon name="search-outline"></ion-icon>
      </div>
      <h1 class="hero-title">Buscar Posts</h1>
      <p class="hero-subtitle">
        Encontre exatamente o que você procura<br>
        em nosso arquivo de reflexões digitais
      </p>
    </div>
  </div>

  <!-- Main Search Content -->
  <div class="search-container">
    <!-- Search Results (75%) -->
    <div class="results-section">
      <div class="results-header">
        <h2 class="results-title">
          {#if filteredPosts.length === $posts.length}
            Todos os Posts ({filteredPosts.length})
          {:else}
            Resultados da Busca ({filteredPosts.length})
          {/if}
        </h2>
        
        {#if searchQuery || selectedCategory || selectedAuthor || selectedTags.length > 0}
          <div class="active-filters">
            <span class="filters-label">Filtros ativos:</span>
            {#if searchQuery}
              <span class="filter-tag">
                <ion-icon name="search-outline"></ion-icon>
                "{searchQuery}"
              </span>
            {/if}
            {#if selectedCategory}
              <span class="filter-tag">
                <ion-icon name="folder-outline"></ion-icon>
                {selectedCategory}
              </span>
            {/if}
            {#if selectedAuthor}
              <span class="filter-tag">
                <ion-icon name="person-outline"></ion-icon>
                {selectedAuthor}
              </span>
            {/if}
            {#each selectedTags as tag}
              <span class="filter-tag">
                <ion-icon name="pricetag-outline"></ion-icon>
                #{tag}
              </span>
            {/each}
            <button class="clear-filters" on:click={clearFilters}>
              <ion-icon name="close-outline"></ion-icon>
              Limpar
            </button>
          </div>
        {/if}
      </div>

      <!-- Posts Grid -->
      {#if filteredPosts.length > 0}
        <div class="posts-grid">
          {#each filteredPosts as post (post.id)}
            <PostCard {post} />
          {/each}
        </div>
      {:else}
        <div class="no-results">
          <div class="no-results-icon">
            <ion-icon name="document-outline"></ion-icon>
          </div>
          <h3 class="no-results-title">Nenhum post encontrado</h3>
          <p class="no-results-description">
            Tente ajustar seus filtros ou usar termos de busca diferentes.
          </p>
          <button class="clear-filters-btn" on:click={clearFilters}>
            <ion-icon name="refresh-outline"></ion-icon>
            Limpar Filtros
          </button>
        </div>
      {/if}
    </div>

    <!-- Search Filters Sidebar (25%) -->
    <div class="filters-section">
      <div class="filters-container">
        <div class="filters-header">
          <div class="filters-icon">
            <ion-icon name="options-outline"></ion-icon>
          </div>
          <h3 class="filters-title">Filtros de Busca</h3>
        </div>

        <!-- Search Input with Autocomplete -->
        <div class="filter-group">
          <label class="filter-label">
            <ion-icon name="search-outline"></ion-icon>
            Buscar por título
          </label>
          <div class="search-input-container">
            <input
              type="text"
              class="search-input"
              placeholder="Digite o título do post..."
              bind:value={searchQuery}
              on:focus={handleSearchFocus}
              on:blur={handleSearchBlur}
            />
            {#if showAutocomplete}
              <div class="autocomplete-dropdown">
                {#each autocompleteResults as post}
                  <button
                    class="autocomplete-item"
                    on:click={() => selectAutocomplete(post)}
                  >
                    <div class="autocomplete-title">{post.title}</div>
                    <div class="autocomplete-meta">
                      <span class="autocomplete-author">{post.author}</span>
                      <span class="autocomplete-category">{post.category}</span>
                    </div>
                  </button>
                {/each}
              </div>
            {/if}
          </div>
        </div>

        <!-- Category Filter -->
        <div class="filter-group">
          <label class="filter-label">
            <ion-icon name="folder-outline"></ion-icon>
            Categoria
          </label>
          <select class="filter-select" bind:value={selectedCategory}>
            <option value="">Todas as categorias</option>
            {#each categories as category}
              <option value={category}>{category}</option>
            {/each}
          </select>
        </div>

        <!-- Author Filter -->
        <div class="filter-group">
          <label class="filter-label">
            <ion-icon name="person-outline"></ion-icon>
            Autor
          </label>
          <select class="filter-select" bind:value={selectedAuthor}>
            <option value="">Todos os autores</option>
            {#each authors as author}
              <option value={author}>{author}</option>
            {/each}
          </select>
        </div>

        <!-- Tags Filter -->
        <div class="filter-group">
          <label class="filter-label">
            <ion-icon name="pricetag-outline"></ion-icon>
            Tags
          </label>
          <div class="tags-container">
            {#each allTags as tag}
              <button
                class="tag-button {selectedTags.includes(tag) ? 'tag-active' : ''}"
                on:click={() => toggleTag(tag)}
              >
                #{tag}
              </button>
            {/each}
          </div>
        </div>

        <!-- Search Stats -->
        <div class="search-stats">
          <div class="stats-item">
            <div class="stats-number">{$posts.length}</div>
            <div class="stats-label">Total de Posts</div>
          </div>
          <div class="stats-item">
            <div class="stats-number">{categories.length}</div>
            <div class="stats-label">Categorias</div>
          </div>
          <div class="stats-item">
            <div class="stats-number">{authors.length}</div>
            <div class="stats-label">Autores</div>
          </div>
        </div>

        <!-- Clear Filters Button -->
        <button class="clear-all-filters" on:click={clearFilters}>
          <ion-icon name="refresh-outline"></ion-icon>
          Limpar Todos os Filtros
        </button>
      </div>
    </div>
  </div>
</section>

<style>
  .search-page {
    min-height: 100vh;
  }

  :root.light-theme .search-page {
    background: linear-gradient(135deg, #FFFFFF 0%, #FAFAFA 50%, #F5F5F7 100%);
  }

  /* Hero Section */
  .search-hero {
    position: relative;
    min-height: 40vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    margin-bottom: 3rem;
  }

  .hero-background {
    position: absolute;
    inset: 0;
  }

  .hero-gradient-1,
  .hero-gradient-2 {
    position: absolute;
    border-radius: 50%;
    filter: blur(4rem);
    opacity: 0.4;
  }

  .hero-gradient-1 {
    top: -6rem;
    left: -6rem;
    width: 20rem;
    height: 20rem;
    background: radial-gradient(circle, #8B5CF6 0%, transparent 70%);
    animation: float-slow 8s ease-in-out infinite;
  }

  :root.light-theme .hero-gradient-1 {
    background: radial-gradient(circle, rgba(0, 122, 255, 0.15) 0%, transparent 70%);
  }

  .hero-gradient-2 {
    bottom: -6rem;
    right: -6rem;
    width: 25rem;
    height: 25rem;
    background: radial-gradient(circle, #EC4899 0%, transparent 70%);
    animation: float-slow 10s ease-in-out infinite reverse;
  }

  :root.light-theme .hero-gradient-2 {
    background: radial-gradient(circle, rgba(255, 45, 146, 0.15) 0%, transparent 70%);
  }

  .hero-content {
    position: relative;
    text-align: center;
    max-width: 48rem;
    padding: 0 1.5rem;
  }

  .hero-icon {
    width: 4rem;
    height: 4rem;
    background: linear-gradient(135deg, #8B5CF6, #EC4899);
    border-radius: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 2rem;
    box-shadow: 0 0.75rem 2rem rgba(139, 92, 246, 0.3);
    animation: pulse-glow 3s ease-in-out infinite;
  }

  :root.light-theme .hero-icon {
    background: linear-gradient(135deg, #007AFF, #5856D6);
    box-shadow: 0 0.75rem 2rem rgba(0, 122, 255, 0.2);
  }

  .hero-icon ion-icon {
    font-size: 2rem;
    color: white;
  }

  .hero-title {
    font-size: clamp(2.5rem, 6vw, 3.5rem);
    font-weight: 700;
    font-family: 'Source Serif Pro', serif;
    background: linear-gradient(45deg, #8B5CF6, #EC4899, #06B6D4);
    background-size: 200% 200%;
    animation: gradient-shift 3s ease infinite;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin: 0 0 1.5rem 0;
    line-height: 1.1;
  }

  .hero-subtitle {
    font-size: clamp(1.125rem, 3vw, 1.25rem);
    color: #d1d5db;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.6;
    margin: 0;
  }

  :root.light-theme .no-results-title {
    color: #1D1D1F;
  }

  :root.light-theme .hero-subtitle {
    color: #424245;
  }

  :root.light-theme .hero-title {
    background: linear-gradient(45deg, #007AFF, #5856D6, #AF52DE);
    background-size: 200% 200%;
    animation: gradient-shift 3s ease infinite;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* Main Container */
  .search-container {
    max-width: 90rem;
    margin: 0 auto;
    padding: 0 1.5rem;
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;
    margin-bottom: 4rem;
  }

  @media (min-width: 64rem) {
    .search-container {
      grid-template-columns: 1fr 20rem;
      gap: 3rem;
    }
  }

  /* Results Section (75%) */
  .results-section {
    min-height: 50vh;
  }

  .results-header {
    margin-bottom: 2rem;
  }

  .results-title {
    font-size: 1.75rem;
    font-weight: 700;
    color: white;
    margin: 0 0 1rem 0;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .results-title {
    color: #1D1D1F;
  }

  .active-filters {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
    margin-top: 1rem;
  }

  .filters-label {
    font-size: 0.875rem;
    color: #9ca3af;
    font-weight: 500;
  }

  :root.light-theme .filters-label {
    color: #8E8E93;
  }

  .filter-tag {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    background: linear-gradient(45deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2));
    border: 1px solid rgba(139, 92, 246, 0.3);
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    color: #d1d5db;
  }

  :root.light-theme .filter-tag {
    background: linear-gradient(45deg, rgba(0, 122, 255, 0.1), rgba(88, 86, 214, 0.1));
    border: 1px solid rgba(0, 122, 255, 0.2);
    color: #007AFF;
  }

  .filter-tag ion-icon {
    font-size: 0.875rem;
  }

  .clear-filters {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    background: rgba(239, 68, 68, 0.2);
    border: 1px solid rgba(239, 68, 68, 0.3);
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    color: #fca5a5;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .clear-filters:hover {
    background: rgba(239, 68, 68, 0.3);
    color: #fecaca;
  }

  :root.light-theme .clear-filters {
    background: rgba(255, 59, 48, 0.1);
    border: 1px solid rgba(255, 59, 48, 0.2);
    color: #FF3B30;
  }

  :root.light-theme .clear-filters:hover {
    background: rgba(255, 59, 48, 0.2);
  }

  .clear-filters ion-icon {
    font-size: 0.875rem;
  }

  /* Posts Grid */
  .posts-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  @media (min-width: 48rem) {
    .posts-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (min-width: 75rem) {
    .posts-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  /* No Results */
  .no-results {
    text-align: center;
    padding: 4rem 2rem;
    background: rgba(26, 26, 35, 0.3);
    border: 1px solid rgba(75, 85, 99, 0.3);
    border-radius: 1.5rem;
  }

  .no-results-icon {
    width: 4rem;
    height: 4rem;
    background: linear-gradient(135deg, #6b7280, #9ca3af);
    border-radius: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
  }

  .no-results-icon ion-icon {
    font-size: 2rem;
    color: white;
  }

  .no-results-title {
    font-size: 1.5rem;
    font-weight: 600;
    color: white;
    margin: 0 0 0.75rem 0;
    font-family: 'Source Serif Pro', serif;
  }

  .no-results-description {
    color: #9ca3af;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.6;
    margin: 0 0 2rem 0;
  }

  :root.light-theme .no-results-description {
    color: #6E6E73;
  }

  .clear-filters-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    background: linear-gradient(45deg, #8B5CF6, #EC4899);
    border: none;
    border-radius: 0.75rem;
    color: white;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    margin: 0 auto;
  }

  .clear-filters-btn:hover {
    transform: translateY(-0.125rem);
    box-shadow: 0 0.5rem 1.5rem rgba(139, 92, 246, 0.3);
  }

  :root.light-theme .clear-filters-btn {
    background: #1D1D1F;
  }

  :root.light-theme .clear-filters-btn:hover {
    background: #2D2D2F;
    box-shadow: 0 0.5rem 1.5rem rgba(29, 29, 31, 0.2);
  }

  /* Filters Section (25%) */
  .filters-section {
    order: -1;
  }

  @media (min-width: 64rem) {
    .filters-section {
      order: 0;
    }
  }

  .filters-container {
    background: rgba(26, 26, 35, 0.5);
    backdrop-filter: blur(0.5rem);
    border: 1px solid rgba(75, 85, 99, 0.5);
    border-radius: 1.5rem;
    padding: 1.5rem;
    position: sticky;
    top: 6rem;
  }

  :root.light-theme .filters-container {
    background: rgba(255, 255, 255, 0.8);
    border: 1px solid rgba(0, 0, 0, 0.06);
  }

  .filters-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid rgba(75, 85, 99, 0.3);
  }

  .filters-icon {
    width: 2.5rem;
    height: 2.5rem;
    background: linear-gradient(135deg, #8B5CF6, #EC4899);
    border-radius: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  :root.light-theme .filters-icon {
    background: linear-gradient(135deg, #007AFF, #5856D6);
  }

  .filters-icon ion-icon {
    font-size: 1.25rem;
    color: white;
  }

  .filters-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: white;
    margin: 0;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .filters-title {
    color: #1D1D1F;
  }

  /* Filter Groups */
  .filter-group {
    margin-bottom: 1.5rem;
  }

  .filter-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    color: #d1d5db;
    margin-bottom: 0.5rem;
  }

  :root.light-theme .filter-label {
    color: #1D1D1F;
  }

  .filter-label ion-icon {
    font-size: 1rem;
    color: #8B5CF6;
  }

  :root.light-theme .filter-label ion-icon {
    color: #007AFF;
  }

  /* Search Input with Autocomplete */
  .search-input-container {
    position: relative;
  }

  .search-input {
    width: 100%;
    padding: 0.75rem 1rem;
    background: rgba(45, 45, 58, 0.5);
    border: 1px solid rgba(75, 85, 99, 0.5);
    border-radius: 0.5rem;
    color: white;
    font-size: 0.875rem;
    transition: all 0.3s ease;
  }

  :root.light-theme .search-input {
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid rgba(0, 0, 0, 0.08);
    color: #1D1D1F;
  }

  .search-input::placeholder {
    color: #9ca3af;
  }

  :root.light-theme .search-input::placeholder {
    color: #8E8E93;
  }

  .search-input:focus {
    outline: none;
    border-color: #8B5CF6;
    box-shadow: 0 0 0 0.125rem rgba(139, 92, 246, 0.2);
    background: rgba(45, 45, 58, 0.8);
  }

  :root.light-theme .search-input:focus {
    border-color: #007AFF;
    box-shadow: 0 0 0 0.125rem rgba(0, 122, 255, 0.2);
    background: rgba(255, 255, 255, 1);
  }

  .autocomplete-dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: rgba(26, 26, 35, 0.95);
    backdrop-filter: blur(0.5rem);
    border: 1px solid rgba(139, 92, 246, 0.3);
    border-radius: 0.5rem;
    margin-top: 0.25rem;
    max-height: 12rem;
    overflow-y: auto;
    z-index: 50;
    box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.3);
  }

  :root.light-theme .autocomplete-dropdown {
    background: rgba(255, 255, 255, 0.95);
    border: 1px solid rgba(0, 122, 255, 0.2);
    box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.1);
  }

  .autocomplete-item {
    width: 100%;
    padding: 0.75rem 1rem;
    background: none;
    border: none;
    text-align: left;
    cursor: pointer;
    transition: all 0.3s ease;
    border-bottom: 1px solid rgba(75, 85, 99, 0.2);
  }

  .autocomplete-item:last-child {
    border-bottom: none;
  }

  .autocomplete-item:hover {
    background: rgba(139, 92, 246, 0.1);
  }

  :root.light-theme .autocomplete-item:hover {
    background: rgba(0, 122, 255, 0.05);
  }

  .autocomplete-title {
    font-size: 0.875rem;
    font-weight: 500;
    color: white;
    margin-bottom: 0.25rem;
  }

  :root.light-theme .autocomplete-title {
    color: #1D1D1F;
  }

  .autocomplete-meta {
    display: flex;
    gap: 0.5rem;
    font-size: 0.75rem;
    color: #9ca3af;
  }

  :root.light-theme .autocomplete-meta {
    color: #8E8E93;
  }

  .autocomplete-author::after {
    content: '•';
    margin-left: 0.5rem;
  }

  /* Select Inputs */
  .filter-select {
    width: 100%;
    padding: 0.75rem 1rem;
    background: rgba(45, 45, 58, 0.5);
    border: 1px solid rgba(75, 85, 99, 0.5);
    border-radius: 0.5rem;
    color: white;
    font-size: 0.875rem;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  :root.light-theme .filter-select {
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid rgba(0, 0, 0, 0.08);
    color: #1D1D1F;
  }

  .filter-select:focus {
    outline: none;
    border-color: #8B5CF6;
    box-shadow: 0 0 0 0.125rem rgba(139, 92, 246, 0.2);
  }

  :root.light-theme .filter-select:focus {
    border-color: #007AFF;
    box-shadow: 0 0 0 0.125rem rgba(0, 122, 255, 0.2);
  }

  .filter-select option {
    background: #1a1a23;
    color: white;
  }

  :root.light-theme .filter-select option {
    background: white;
    color: #1D1D1F;
  }

  /* Tags Container */
  .tags-container {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .tag-button {
    padding: 0.375rem 0.75rem;
    background: rgba(75, 85, 99, 0.3);
    border: 1px solid rgba(75, 85, 99, 0.5);
    border-radius: 9999px;
    color: #d1d5db;
    font-size: 0.75rem;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  :root.light-theme .tag-button {
    background: rgba(0, 0, 0, 0.05);
    border: 1px solid rgba(0, 0, 0, 0.1);
    color: #424245;
  }

  .tag-button:hover {
    background: rgba(139, 92, 246, 0.2);
    border-color: rgba(139, 92, 246, 0.5);
    color: white;
  }

  :root.light-theme .tag-button:hover {
    background: rgba(0, 122, 255, 0.1);
    border-color: rgba(0, 122, 255, 0.3);
    color: #007AFF;
  }

  .tag-active {
    background: linear-gradient(45deg, rgba(139, 92, 246, 0.3), rgba(236, 72, 153, 0.3));
    border-color: rgba(139, 92, 246, 0.5);
    color: white;
  }

  :root.light-theme .tag-active {
    background: linear-gradient(45deg, rgba(0, 122, 255, 0.15), rgba(88, 86, 214, 0.15));
    border-color: rgba(0, 122, 255, 0.4);
    color: #007AFF;
  }

  /* Search Stats */
  .search-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.75rem;
    margin: 1.5rem 0;
    padding: 1rem;
    background: rgba(45, 45, 58, 0.3);
    border-radius: 0.75rem;
    border: 1px solid rgba(75, 85, 99, 0.3);
  }

  :root.light-theme .search-stats {
    background: rgba(0, 0, 0, 0.02);
    border: 1px solid rgba(0, 0, 0, 0.06);
  }

  .stats-item {
    text-align: center;
  }

  .stats-number {
    font-size: 1.25rem;
    font-weight: 700;
    color: #8B5CF6;
    margin-bottom: 0.25rem;
  }

  :root.light-theme .stats-number {
    color: #007AFF;
  }

  .stats-label {
    font-size: 0.75rem;
    color: #9ca3af;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  :root.light-theme .stats-label {
    color: #8E8E93;
  }

  /* Clear All Filters Button */
  .clear-all-filters {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.75rem 1rem;
    background: transparent;
    border: 2px solid rgba(139, 92, 246, 0.5);
    border-radius: 0.5rem;
    color: white;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .clear-all-filters:hover {
    background: rgba(139, 92, 246, 0.1);
    border-color: #8B5CF6;
    transform: translateY(-0.125rem);
  }

  :root.light-theme .clear-all-filters {
    background: transparent;
    border: 2px solid rgba(0, 122, 255, 0.5);
    color: #007AFF;
  }

  :root.light-theme .clear-all-filters:hover {
    background: rgba(0, 122, 255, 0.1);
    border-color: #007AFF;
  }

  .clear-all-filters ion-icon {
    font-size: 1rem;
  }

  /* Animations */
  @keyframes gradient-shift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }

  @keyframes float-slow {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-2rem) rotate(5deg); }
  }

  @keyframes pulse-glow {
    0%, 100% { 
      box-shadow: 0 0.75rem 2rem rgba(139, 92, 246, 0.3);
      transform: scale(1);
    }
    50% { 
      box-shadow: 0 1rem 2.5rem rgba(139, 92, 246, 0.5);
      transform: scale(1.05);
    }
  }
</style>