<script lang="ts">
  import { posts, currentPage, selectedPost } from '../lib/stores';
  import type { Post } from '../lib/types';

  // Get featured post (latest) and sidebar posts
  $: featuredPost = $posts.find(p => p.status === 'published') || $posts[0];
  $: sidebarPosts = $posts.filter(p => p.status === 'published' && p.id !== featuredPost?.id).slice(0, 3);

  function openPost(post: Post) {
    selectedPost.set(post);
    currentPage.set('post');
  }

  function goToSearch() {
    currentPage.set('search');
  }

  function formatDate(date: string): string {
    return new Date(date).toLocaleDateString('pt-BR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }
</script>

<section class="posts-section">
  <div class="posts-container">
    <!-- Section Header -->
    <header class="section-header">
      <div class="header-content">
        <h2 class="posts-title">Últimas Reflexões</h2>
        <p class="posts-subtitle">
          Explorando as intersecções entre tecnologia, design e experiência humana
        </p>
      </div>
      <div class="header-decoration">
        <div class="decoration-line"></div>
        <div class="decoration-dot"></div>
      </div>
    </header>

    <!-- Featured Posts Layout (80% + 20%) -->
    <div class="featured-layout">
      <!-- Main Featured Post (80% width) -->
      <div class="main-featured">
        {#if featuredPost}
          <article class="featured-post-card" on:click={() => openPost(featuredPost)}>
            <div class="featured-image">
              <div class="image-placeholder">
                <ion-icon name="image-outline"></ion-icon>
              </div>
              <div class="featured-badge">
                <ion-icon name="star"></ion-icon>
                <span>Destaque</span>
              </div>
              <div class="category-overlay">
                <span class="category-tag">{featuredPost.category}</span>
              </div>
            </div>
            
            <div class="featured-content">
              <div class="featured-meta">
                <div class="meta-item">
                  <ion-icon name="calendar-outline"></ion-icon>
                  <span>{formatDate(featuredPost.date)}</span>
                </div>
                <div class="meta-divider">•</div>
                <div class="meta-item">
                  <ion-icon name="time-outline"></ion-icon>
                  <span>{featuredPost.readTime} min</span>
                </div>
                <div class="meta-divider">•</div>
                <div class="meta-item">
                  <ion-icon name="person-outline"></ion-icon>
                  <span>{featuredPost.author}</span>
                </div>
              </div>
              
              <h3 class="featured-title">{featuredPost.title}</h3>
              <p class="featured-excerpt">{featuredPost.excerpt}</p>
              
              <div class="featured-tags">
                {#each featuredPost.tags.slice(0, 3) as tag}
                  <span class="tag">#{tag}</span>
                {/each}
              </div>
              
              <div class="featured-footer">
                <button class="read-more-btn">
                  <span>Ler Artigo Completo</span>
                  <ion-icon name="arrow-forward-outline"></ion-icon>
                </button>
              </div>
            </div>
          </article>
        {/if}
      </div>

      <!-- Sidebar Posts (20% width) -->
      <div class="sidebar-posts">
        {#each sidebarPosts as post (post.id)}
          <article class="sidebar-post-card" on:click={() => openPost(post)}>
            <div class="sidebar-image">
              <div class="image-placeholder-small">
                <ion-icon name="document-text-outline"></ion-icon>
              </div>
              <div class="sidebar-category">
                <span>{post.category}</span>
              </div>
            </div>
            
            <div class="sidebar-content">
              <div class="sidebar-meta">
                <span class="sidebar-date">{formatDate(post.date)}</span>
                <span class="sidebar-read-time">{post.readTime} min</span>
              </div>
              
              <h4 class="sidebar-title">{post.title}</h4>
              <p class="sidebar-excerpt">{post.excerpt.substring(0, 100)}...</p>
              
              <div class="sidebar-footer">
                <span class="sidebar-author">{post.author}</span>
                <button class="sidebar-read-btn">
                  <ion-icon name="arrow-forward-outline"></ion-icon>
                </button>
              </div>
            </div>
          </article>
        {/each}
      </div>
    </div>

    <!-- More Posts Hero -->
    <div class="more-posts-hero">
      <div class="hero-bg">
        <div class="hero-gradient-1"></div>
        <div class="hero-gradient-2"></div>
      </div>
      
      <div class="hero-content">
        <div class="hero-icon">
          <ion-icon name="library-outline"></ion-icon>
        </div>
        
        <h3 class="hero-title">Explore Mais Reflexões</h3>
        <p class="hero-description">
          Descubra nossa coleção completa de artigos sobre tecnologia, design e arte digital. 
          Use nossa busca avançada para encontrar exatamente o que procura.
        </p>
        
        <div class="hero-stats">
          <div class="stat-item">
            <div class="stat-number">{$posts.length}+</div>
            <div class="stat-label">Posts</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">3</div>
            <div class="stat-label">Categorias</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">∞</div>
            <div class="stat-label">Ideias</div>
          </div>
        </div>
        
        <button class="explore-btn" on:click={goToSearch}>
          <ion-icon name="search-outline"></ion-icon>
          <span>Explorar Todos os Posts</span>
        </button>
      </div>
    </div>

    <!-- Newsletter Section -->
    <div class="newsletter-section">
      <div class="newsletter-bg">
        <div class="newsletter-gradient"></div>
      </div>
      
      <div class="newsletter-content">
        <div class="newsletter-icon">
          <ion-icon name="mail-outline"></ion-icon>
        </div>
        
        <h3 class="newsletter-title">Newsletter Semanal</h3>
        <p class="newsletter-description">
          Receba nossas reflexões mais profundas e insights exclusivos diretamente no seu email. 
          Sem spam, apenas conteúdo de qualidade.
        </p>
        
        <form class="newsletter-form">
          <div class="form-group">
            <input 
              type="email" 
              placeholder="Seu melhor email"
              class="newsletter-input"
              required
            />
            <button type="submit" class="newsletter-submit">
              <ion-icon name="send-outline"></ion-icon>
              <span>Inscrever-se</span>
            </button>
          </div>
          <p class="newsletter-note">
            Enviamos apenas uma newsletter por semana com nossos melhores conteúdos.
          </p>
        </form>
        
        <div class="newsletter-features">
          <div class="feature-item">
            <ion-icon name="checkmark-circle-outline"></ion-icon>
            <span>Conteúdo exclusivo</span>
          </div>
          <div class="feature-item">
            <ion-icon name="checkmark-circle-outline"></ion-icon>
            <span>Sem spam</span>
          </div>
          <div class="feature-item">
            <ion-icon name="checkmark-circle-outline"></ion-icon>
            <span>Cancele a qualquer momento</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .posts-section {
    padding: 4rem 0;
    position: relative;
  }

  .posts-container {
    max-width: 75rem;
    margin: 0 auto;
    padding: 0 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 4rem;
  }

  /* Section Header */
  .section-header {
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .header-content {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .posts-title {
    font-size: 2.25rem;
    font-weight: 700;
    color: #d1d5db;
    margin: 0;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .posts-title {
    color: #1D1D1F;
  }

  .posts-subtitle {
    color: #9ca3af;
    font-size: 1.125rem;
    font-family: 'Source Serif Pro', serif;
    margin: 0;
    max-width: 32rem;
    margin-left: auto;
    margin-right: auto;
  }

  :root.light-theme .posts-subtitle {
    color: #6E6E73;
  }

  .header-decoration {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }

  .decoration-line {
    height: 2px;
    width: 4rem;
    background: linear-gradient(90deg, transparent, #8B5CF6, #EC4899, transparent);
  }

  :root.light-theme .decoration-line {
    background: linear-gradient(90deg, transparent, #007AFF, #5856D6, transparent);
  }

  .decoration-dot {
    width: 0.5rem;
    height: 0.5rem;
    background: #EC4899;
    border-radius: 50%;
  }

  :root.light-theme .decoration-dot {
    background: #FF2D92;
  }

  /* Featured Layout */
  .featured-layout {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  @media (min-width: 64rem) {
    .featured-layout {
      grid-template-columns: 4fr 1fr;
      gap: 3rem;
    }
  }

  /* Main Featured Post */
  .main-featured {
    width: 100%;
  }

  .featured-post-card {
    background: rgba(26, 26, 35, 0.5);
    backdrop-filter: blur(0.5rem);
    border: 1px solid rgba(139, 92, 246, 0.3);
    border-radius: 1.5rem;
    overflow: hidden;
    transition: all 0.5s ease;
    cursor: pointer;
    display: flex;
    flex-direction: column;
  }

  .featured-post-card:hover {
    transform: translateY(-0.5rem);
    box-shadow: 0 2rem 4rem rgba(139, 92, 246, 0.3);
    border-color: rgba(139, 92, 246, 0.5);
  }

  :root.light-theme .featured-post-card {
    background: rgba(255, 255, 255, 0.8);
    border: 1px solid rgba(0, 0, 0, 0.06);
  }

  :root.light-theme .featured-post-card:hover {
    box-shadow: 0 2rem 4rem rgba(0, 122, 255, 0.15);
    border-color: rgba(0, 122, 255, 0.3);
  }

  .featured-image {
    position: relative;
    height: 20rem;
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(6, 182, 212, 0.3));
    display: flex;
    align-items: center;
    justify-content: center;
  }

  :root.light-theme .featured-image {
    background: linear-gradient(135deg, rgba(0, 122, 255, 0.1), rgba(50, 173, 230, 0.1));
  }

  .image-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
  }

  .image-placeholder ion-icon {
    font-size: 4rem;
    color: rgba(255, 255, 255, 0.5);
  }

  :root.light-theme .image-placeholder ion-icon {
    color: rgba(0, 122, 255, 0.3);
  }

  .featured-badge {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: linear-gradient(45deg, #8B5CF6, #EC4899);
    padding: 0.5rem 1rem;
    border-radius: 9999px;
    display: flex;
    align-items: center;
    gap: 0.375rem;
    font-size: 0.875rem;
    font-weight: 500;
    color: white;
    box-shadow: 0 0.5rem 1rem rgba(139, 92, 246, 0.3);
  }

  :root.light-theme .featured-badge {
    background: linear-gradient(45deg, #007AFF, #5856D6);
    box-shadow: 0 0.5rem 1rem rgba(0, 122, 255, 0.2);
  }

  .featured-badge ion-icon {
    font-size: 1rem;
  }

  .category-overlay {
    position: absolute;
    bottom: 1rem;
    left: 1rem;
  }

  .category-tag {
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(0.5rem);
    padding: 0.375rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 500;
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  :root.light-theme .category-tag {
    background: rgba(255, 255, 255, 0.9);
    color: #1D1D1F;
    border: 1px solid rgba(0, 0, 0, 0.1);
  }

  .featured-content {
    padding: 2rem;
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .featured-meta {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1rem;
    font-size: 0.875rem;
    color: #9ca3af;
    flex-wrap: wrap;
  }

  :root.light-theme .featured-meta {
    color: #8E8E93;
  }

  .meta-item {
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }

  .meta-item ion-icon {
    font-size: 1rem;
  }

  .meta-divider {
    color: #6b7280;
  }

  .featured-title {
    font-size: 1.75rem;
    font-weight: 700;
    color: #d1d5db;
    margin: 0 0 1rem 0;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.3;
  }

  :root.light-theme .featured-title {
    color: #1D1D1F;
  }

  .featured-excerpt {
    color: #9ca3af;
    margin: 0 0 1.5rem 0;
    line-height: 1.6;
    font-family: 'Source Serif Pro', serif;
    font-size: 1.125rem;
    flex: 1;
  }

  :root.light-theme .featured-excerpt {
    color: #6E6E73;
  }

  .featured-tags {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-bottom: 1.5rem;
  }

  .tag {
    background: rgba(139, 92, 246, 0.2);
    border: 1px solid rgba(139, 92, 246, 0.3);
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    color: #d1d5db;
  }

  :root.light-theme .tag {
    background: rgba(0, 122, 255, 0.1);
    border: 1px solid rgba(0, 122, 255, 0.2);
    color: #007AFF;
  }

  .featured-footer {
    margin-top: auto;
  }

  .read-more-btn {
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
    width: fit-content;
  }

  .read-more-btn:hover {
    transform: translateY(-0.125rem);
    box-shadow: 0 0.5rem 1.5rem rgba(139, 92, 246, 0.4);
  }

  :root.light-theme .read-more-btn {
    background: #1D1D1F;
  }

  :root.light-theme .read-more-btn:hover {
    background: #2D2D2F;
    box-shadow: 0 0.5rem 1.5rem rgba(29, 29, 31, 0.3);
  }

  .read-more-btn ion-icon {
    font-size: 1rem;
  }

  /* Sidebar Posts */
  .sidebar-posts {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .sidebar-post-card {
    background: rgba(26, 26, 35, 0.3);
    border: 1px solid rgba(75, 85, 99, 0.3);
    border-radius: 1rem;
    overflow: hidden;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .sidebar-post-card:hover {
    border-color: rgba(139, 92, 246, 0.5);
    transform: translateX(0.25rem);
  }

  :root.light-theme .sidebar-post-card {
    background: rgba(255, 255, 255, 0.6);
    border: 1px solid rgba(0, 0, 0, 0.06);
  }

  :root.light-theme .sidebar-post-card:hover {
    border-color: rgba(0, 122, 255, 0.3);
  }

  .sidebar-image {
    position: relative;
    height: 6rem;
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2));
    display: flex;
    align-items: center;
    justify-content: center;
  }

  :root.light-theme .sidebar-image {
    background: linear-gradient(135deg, rgba(0, 122, 255, 0.08), rgba(88, 86, 214, 0.08));
  }

  .image-placeholder-small ion-icon {
    font-size: 1.5rem;
    color: rgba(255, 255, 255, 0.6);
  }

  :root.light-theme .image-placeholder-small ion-icon {
    color: rgba(0, 122, 255, 0.4);
  }

  .sidebar-category {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(0.5rem);
    padding: 0.25rem 0.5rem;
    border-radius: 9999px;
    font-size: 0.625rem;
    font-weight: 500;
    color: white;
  }

  :root.light-theme .sidebar-category {
    background: rgba(255, 255, 255, 0.9);
    color: #1D1D1F;
  }

  .sidebar-content {
    padding: 1rem;
  }

  .sidebar-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.5rem;
    font-size: 0.75rem;
    color: #9ca3af;
  }

  :root.light-theme .sidebar-meta {
    color: #8E8E93;
  }

  .sidebar-title {
    font-size: 1rem;
    font-weight: 600;
    color: #d1d5db;
    margin: 0 0 0.5rem 0;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  :root.light-theme .sidebar-title {
    color: #1D1D1F;
  }

  .sidebar-excerpt {
    color: #9ca3af;
    font-size: 0.875rem;
    line-height: 1.4;
    margin: 0 0 1rem 0;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  :root.light-theme .sidebar-excerpt {
    color: #6E6E73;
  }

  .sidebar-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .sidebar-author {
    font-size: 0.75rem;
    color: #9ca3af;
    font-weight: 500;
  }

  :root.light-theme .sidebar-author {
    color: #8E8E93;
  }

  .sidebar-read-btn {
    width: 2rem;
    height: 2rem;
    background: rgba(139, 92, 246, 0.2);
    border: 1px solid rgba(139, 92, 246, 0.3);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .sidebar-read-btn:hover {
    background: rgba(139, 92, 246, 0.3);
    transform: scale(1.1);
  }

  :root.light-theme .sidebar-read-btn {
    background: rgba(0, 122, 255, 0.1);
    border: 1px solid rgba(0, 122, 255, 0.2);
  }

  :root.light-theme .sidebar-read-btn:hover {
    background: rgba(0, 122, 255, 0.2);
  }

  .sidebar-read-btn ion-icon {
    font-size: 0.875rem;
    color: #d1d5db;
  }

  :root.light-theme .sidebar-read-btn ion-icon {
    color: #007AFF;
  }

  /* More Posts Hero */
  .more-posts-hero {
    position: relative;
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(236, 72, 153, 0.1));
    border: 1px solid rgba(139, 92, 246, 0.2);
    border-radius: 2rem;
    padding: 4rem 2rem;
    text-align: center;
    backdrop-filter: blur(0.5rem);
    overflow: hidden;
  }

  :root.light-theme .more-posts-hero {
    background: linear-gradient(135deg, rgba(0, 122, 255, 0.05), rgba(88, 86, 214, 0.05));
    border: 1px solid rgba(0, 122, 255, 0.1);
  }

  .hero-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .hero-gradient-1,
  .hero-gradient-2 {
    position: absolute;
    border-radius: 50%;
    filter: blur(3rem);
    opacity: 0.3;
  }

  .hero-gradient-1 {
    top: -5rem;
    left: -5rem;
    width: 15rem;
    height: 15rem;
    background: radial-gradient(circle, #8B5CF6 0%, transparent 70%);
  }

  .hero-gradient-2 {
    bottom: -5rem;
    right: -5rem;
    width: 20rem;
    height: 20rem;
    background: radial-gradient(circle, #EC4899 0%, transparent 70%);
  }

  :root.light-theme .hero-gradient-1 {
    background: radial-gradient(circle, rgba(0, 122, 255, 0.1) 0%, transparent 70%);
  }

  :root.light-theme .hero-gradient-2 {
    background: radial-gradient(circle, rgba(255, 45, 146, 0.1) 0%, transparent 70%);
  }

  .hero-content {
    position: relative;
    z-index: 2;
    max-width: 32rem;
    margin: 0 auto;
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
    box-shadow: 0 0.5rem 2rem rgba(139, 92, 246, 0.4);
  }

  :root.light-theme .hero-icon {
    background: linear-gradient(135deg, #007AFF, #5856D6);
    box-shadow: 0 0.5rem 2rem rgba(0, 122, 255, 0.3);
  }

  .hero-icon ion-icon {
    font-size: 2rem;
    color: white;
  }

  .hero-title {
    font-size: 2rem;
    font-weight: 700;
    color: #d1d5db;
    margin: 0 0 1rem 0;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .hero-title {
    color: #1D1D1F;
  }

  .hero-description {
    color: #9ca3af;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.6;
    margin: 0 0 2rem 0;
    font-size: 1.125rem;
  }

  :root.light-theme .hero-description {
    color: #6E6E73;
  }

  .hero-stats {
    display: flex;
    justify-content: center;
    gap: 2rem;
    margin-bottom: 2rem;
  }

  .stat-item {
    text-align: center;
  }

  .stat-number {
    font-size: 1.5rem;
    font-weight: 700;
    color: #8B5CF6;
    margin-bottom: 0.25rem;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .stat-number {
    color: #007AFF;
  }

  .stat-label {
    font-size: 0.875rem;
    color: #9ca3af;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-weight: 500;
  }

  :root.light-theme .stat-label {
    color: #8E8E93;
  }

  .explore-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem 2rem;
    background: linear-gradient(45deg, #8B5CF6, #EC4899);
    border: none;
    border-radius: 0.75rem;
    color: white;
    font-weight: 500;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    margin: 0 auto;
    box-shadow: 0 0.5rem 2rem rgba(139, 92, 246, 0.4);
  }

  .explore-btn:hover {
    transform: translateY(-0.25rem);
    box-shadow: 0 0.75rem 2.5rem rgba(139, 92, 246, 0.6);
  }

  :root.light-theme .explore-btn {
    background: #1D1D1F;
    box-shadow: 0 0.5rem 2rem rgba(29, 29, 31, 0.3);
  }

  :root.light-theme .explore-btn:hover {
    background: #2D2D2F;
    box-shadow: 0 0.75rem 2.5rem rgba(29, 29, 31, 0.4);
  }

  .explore-btn ion-icon {
    font-size: 1.125rem;
  }

  /* Newsletter Section */
  .newsletter-section {
    position: relative;
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(6, 182, 212, 0.1));
    border: 1px solid rgba(139, 92, 246, 0.2);
    border-radius: 2rem;
    padding: 4rem 2rem;
    text-align: center;
    backdrop-filter: blur(0.5rem);
    overflow: hidden;
  }

  :root.light-theme .newsletter-section {
    background: linear-gradient(135deg, rgba(0, 122, 255, 0.05), rgba(50, 173, 230, 0.05));
    border: 1px solid rgba(0, 122, 255, 0.1);
  }

  .newsletter-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .newsletter-gradient {
    position: absolute;
    top: -10rem;
    left: 50%;
    transform: translateX(-50%);
    width: 30rem;
    height: 30rem;
    background: radial-gradient(circle, rgba(6, 182, 212, 0.2) 0%, transparent 70%);
    border-radius: 50%;
    filter: blur(3rem);
  }

  :root.light-theme .newsletter-gradient {
    background: radial-gradient(circle, rgba(50, 173, 230, 0.1) 0%, transparent 70%);
  }

  .newsletter-content {
    position: relative;
    z-index: 2;
    max-width: 32rem;
    margin: 0 auto;
  }

  .newsletter-icon {
    width: 4rem;
    height: 4rem;
    background: linear-gradient(135deg, #06B6D4, #10B981);
    border-radius: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 2rem;
    box-shadow: 0 0.5rem 2rem rgba(6, 182, 212, 0.4);
  }

  :root.light-theme .newsletter-icon {
    background: linear-gradient(135deg, #32ADE6, #30D158);
    box-shadow: 0 0.5rem 2rem rgba(50, 173, 230, 0.3);
  }

  .newsletter-icon ion-icon {
    font-size: 2rem;
    color: white;
  }

  .newsletter-title {
    font-size: 2rem;
    font-weight: 700;
    color: #d1d5db;
    margin: 0 0 1rem 0;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .newsletter-title {
    color: #1D1D1F;
  }

  .newsletter-description {
    color: #9ca3af;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.6;
    margin: 0 0 2rem 0;
    font-size: 1.125rem;
  }

  :root.light-theme .newsletter-description {
    color: #6E6E73;
  }

  .newsletter-form {
    margin-bottom: 2rem;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  @media (min-width: 48rem) {
    .form-group {
      flex-direction: row;
      align-items: center;
    }
  }

  .newsletter-input {
    flex: 1;
    padding: 1rem 1.5rem;
    background: rgba(45, 45, 58, 0.5);
    border: 1px solid rgba(75, 85, 99, 0.5);
    border-radius: 0.75rem;
    color: #d1d5db;
    font-size: 1rem;
    transition: all 0.3s ease;
  }

  :root.light-theme .newsletter-input {
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid rgba(0, 0, 0, 0.08);
    color: #1D1D1F;
  }

  .newsletter-input::placeholder {
    color: #9ca3af;
  }

  :root.light-theme .newsletter-input::placeholder {
    color: #8E8E93;
  }

  .newsletter-input:focus {
    outline: none;
    border-color: #06B6D4;
    box-shadow: 0 0 0 0.125rem rgba(6, 182, 212, 0.2);
  }

  :root.light-theme .newsletter-input:focus {
    border-color: #32ADE6;
    box-shadow: 0 0 0 0.125rem rgba(50, 173, 230, 0.2);
  }

  .newsletter-submit {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem 2rem;
    background: linear-gradient(45deg, #06B6D4, #10B981);
    border: none;
    border-radius: 0.75rem;
    color: white;
    font-weight: 500;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    white-space: nowrap;
  }

  .newsletter-submit:hover {
    transform: translateY(-0.125rem);
    box-shadow: 0 0.5rem 1.5rem rgba(6, 182, 212, 0.4);
  }

  :root.light-theme .newsletter-submit {
    background: linear-gradient(45deg, #32ADE6, #30D158);
  }

  .newsletter-submit ion-icon {
    font-size: 1.125rem;
  }

  .newsletter-note {
    font-size: 0.875rem;
    color: #9ca3af;
    margin: 0;
  }

  :root.light-theme .newsletter-note {
    color: #8E8E93;
  }

  .newsletter-features {
    display: flex;
    justify-content: center;
    gap: 2rem;
    flex-wrap: wrap;
  }

  .feature-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    color: #d1d5db;
  }

  :root.light-theme .feature-item {
    color: #424245;
  }

  .feature-item ion-icon {
    font-size: 1rem;
    color: #10B981;
  }

  :root.light-theme .feature-item ion-icon {
    color: #30D158;
  }
</style>