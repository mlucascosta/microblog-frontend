<script lang="ts">
  import { selectedPost, currentPage } from '../lib/stores';
  import type { Post } from '../lib/types';

  export let post: Post;

  function goBack() {
    currentPage.set('home');
    selectedPost.set(null);
  }

  function formatDate(date: string): string {
    return new Date(date).toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
</script>

<article class="post-detail">
  <!-- Back button -->
  <button class="back-button" on:click={goBack}>
    <ion-icon name="arrow-back-outline" class="back-icon"></ion-icon>
    Voltar aos posts
  </button>

  <!-- Post header -->
  <header class="post-header">
    <div class="post-badges">
      <span class="category-badge">
        {post.category}
      </span>
      <div class="meta-info">
        <ion-icon name="calendar-outline" class="meta-icon"></ion-icon>
        {formatDate(post.date)}
      </div>
      <div class="meta-info">
        <ion-icon name="time-outline" class="meta-icon"></ion-icon>
        {post.readTime} min de leitura
      </div>
    </div>

    <h1 class="post-title">
      {post.title}
    </h1>

    <div class="author-section">
      <div class="author-info">
        <div class="author-avatar">
          <ion-icon name="person" class="avatar-icon"></ion-icon>
        </div>
        <div class="author-details">
          <p class="author-name">{post.author}</p>
          <p class="author-role">Autor</p>
        </div>
      </div>

      <div class="post-actions">
        <button class="action-button">
          <ion-icon name="heart-outline" class="action-icon"></ion-icon>
        </button>
        <button class="action-button">
          <ion-icon name="share-social-outline" class="action-icon"></ion-icon>
        </button>
      </div>
    </div>
  </header>

  <!-- Post content -->
  <div class="post-content">
    <div class="content-text">
      {@html post.content}
    </div>
  </div>

  <!-- Tags -->
  <div class="tags-section">
    <h3 class="tags-title">Tags</h3>
    <div class="tags-list">
      {#each post.tags as tag}
        <span class="tag">
          #{tag}
        </span>
      {/each}
    </div>
  </div>
</article>

<style>
  .post-detail {
    max-width: 64rem;
    margin: 0 auto;
    padding: 2rem 1.5rem;
  }

  .back-button {
    display: flex;
    align-items: center;
    color: #9ca3af;
    background: none;
    border: none;
    cursor: pointer;
    margin-bottom: 2rem;
    transition: color 0.3s ease;
    font-size: 1rem;
  }

  .back-button:hover {
    color: #8B5CF6;
  }

  .back-icon {
    margin-right: 0.5rem;
    transition: transform 0.3s ease;
  }

  .back-button:hover .back-icon {
    transform: translateX(-0.25rem);
  }

  .post-header {
    margin-bottom: 3rem;
  }

  .post-badges {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .category-badge {
    background: linear-gradient(45deg, #8B5CF6, #EC4899);
    padding: 0.5rem 1rem;
    border-radius: 9999px;
    font-size: 0.875rem;
    font-weight: 500;
    color: white;
  }

  .meta-info {
    display: flex;
    align-items: center;
    color: #9ca3af;
    font-size: 0.875rem;
  }

  .meta-icon {
    margin-right: 0.5rem;
  }

  .post-title {
    font-size: clamp(2.25rem, 5vw, 3rem);
    font-weight: 700;
    color: white;
    margin-bottom: 1.5rem;
    line-height: 1.2;
    font-family: 'Source Serif Pro', serif;
  }

  .author-section {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 1px solid #4b5563;
    border-bottom: 1px solid #4b5563;
    padding: 1.5rem 0;
  }

  .author-info {
    display: flex;
    align-items: center;
  }

  .author-avatar {
    width: 3rem;
    height: 3rem;
    background: linear-gradient(135deg, #8B5CF6, #EC4899);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 1rem;
  }

  .avatar-icon {
    color: white;
    font-size: 1.25rem;
  }

  .author-name {
    color: white;
    font-weight: 500;
    margin: 0;
  }

  .author-role {
    color: #9ca3af;
    font-size: 0.875rem;
    margin: 0;
  }

  .post-actions {
    display: flex;
    gap: 0.75rem;
  }

  .action-button {
    padding: 0.75rem;
    border-radius: 0.5rem;
    background: #2d2d3a;
    border: 1px solid #4b5563;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .action-button:hover {
    background: rgba(139, 92, 246, 0.2);
    border-color: rgba(139, 92, 246, 0.5);
  }

  .action-icon {
    font-size: 1.25rem;
    color: #9ca3af;
    transition: color 0.3s ease;
  }

  .action-button:hover .action-icon {
    color: #EC4899;
  }

  .post-content {
    margin-bottom: 3rem;
  }

  .content-text {
    color: #d1d5db;
    line-height: 1.7;
    font-family: 'Source Serif Pro', serif;
    font-size: 1.125rem;
  }

  .content-text :global(h2) {
    font-size: 1.5rem;
    font-weight: 700;
    color: white;
    margin-top: 2rem;
    margin-bottom: 1rem;
    font-family: 'Source Serif Pro', serif;
    background: linear-gradient(45deg, #8B5CF6, #EC4899);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .content-text :global(p) {
    color: #d1d5db;
    line-height: 1.7;
    font-family: 'Source Serif Pro', serif;
    margin-bottom: 1.5rem;
  }

  .tags-section {
    margin-top: 3rem;
    padding-top: 2rem;
    border-top: 1px solid #4b5563;
  }

  .tags-title {
    font-size: 1.125rem;
    font-weight: 600;
    color: white;
    margin-bottom: 1rem;
  }

  .tags-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .tag {
    background: linear-gradient(45deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2));
    border: 1px solid rgba(139, 92, 246, 0.3);
    padding: 0.5rem 1rem;
    border-radius: 9999px;
    font-size: 0.875rem;
    color: #d1d5db;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .tag:hover {
    background: linear-gradient(45deg, rgba(139, 92, 246, 0.3), rgba(236, 72, 153, 0.3));
  }
</style>