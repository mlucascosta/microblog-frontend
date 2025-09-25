<script lang="ts">
  import { selectedPost, currentPage } from '../lib/stores';
  import type { Post } from '../lib/types';

  export let post: Post;

  function openPost() {
    selectedPost.set(post);
    currentPage.set('post');
  }

  function formatDate(date: string): string {
    return new Date(date).toLocaleDateString('pt-BR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }
</script>

<article class="post-card" on:click={openPost}>
  <!-- Post Image -->
  <div class="post-image">
    <div class="image-placeholder">
      <ion-icon name="document-text-outline"></ion-icon>
    </div>
    <div class="post-category">
      <span class="category-badge">{post.category}</span>
    </div>
  </div>

  <!-- Post Content -->
  <div class="post-content">
    <!-- Post Meta -->
    <div class="post-meta">
      <div class="meta-item">
        <ion-icon name="calendar-outline"></ion-icon>
        <span>{formatDate(post.date)}</span>
      </div>
      <div class="meta-item">
        <ion-icon name="time-outline"></ion-icon>
        <span>{post.readTime} min</span>
      </div>
    </div>

    <!-- Post Title -->
    <h3 class="post-title">{post.title}</h3>

    <!-- Post Excerpt -->
    <p class="post-excerpt">{post.excerpt}</p>

    <!-- Post Footer -->
    <div class="post-footer">
      <div class="author-info">
        <div class="author-avatar">
          <ion-icon name="person"></ion-icon>
        </div>
        <span class="author-name">{post.author}</span>
      </div>

      <div class="post-tags">
        {#each post.tags.slice(0, 2) as tag}
          <span class="tag">#{tag}</span>
        {/each}
      </div>
    </div>
  </div>
</article>

<style>
  .post-card {
    background: rgba(26, 26, 35, 0.5);
    backdrop-filter: blur(0.5rem);
    border: 1px solid rgba(75, 85, 99, 0.5);
    border-radius: 1.5rem;
    overflow: hidden;
    transition: all 0.5s ease;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .post-card:hover {
    border-color: rgba(139, 92, 246, 0.5);
    transform: translateY(-0.5rem);
    box-shadow: 0 1.5rem 3rem rgba(0, 0, 0, 0.3);
  }

  :root.light-theme .post-card {
    background: rgba(255, 255, 255, 0.8);
    border: 1px solid rgba(0, 0, 0, 0.06);
  }

  :root.light-theme .post-card:hover {
    border-color: rgba(0, 122, 255, 0.3);
    box-shadow: 0 1.5rem 3rem rgba(0, 122, 255, 0.15);
  }

  /* Post Image */
  .post-image {
    position: relative;
    height: 12rem;
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(236, 72, 153, 0.3));
    display: flex;
    align-items: center;
    justify-content: center;
  }

  :root.light-theme .post-image {
    background: linear-gradient(135deg, rgba(0, 122, 255, 0.1), rgba(88, 86, 214, 0.1));
  }

  .image-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
  }

  .image-placeholder ion-icon {
    font-size: 3rem;
    color: rgba(255, 255, 255, 0.5);
  }

  :root.light-theme .image-placeholder ion-icon {
    color: rgba(0, 122, 255, 0.3);
  }

  .post-category {
    position: absolute;
    top: 1rem;
    right: 1rem;
  }

  .category-badge {
    background: linear-gradient(45deg, rgba(139, 92, 246, 0.9), rgba(236, 72, 153, 0.9));
    backdrop-filter: blur(0.5rem);
    padding: 0.375rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 500;
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  :root.light-theme .category-badge {
    background: linear-gradient(45deg, rgba(0, 122, 255, 0.9), rgba(88, 86, 214, 0.9));
  }

  /* Post Content */
  .post-content {
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .post-meta {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1rem;
    font-size: 0.875rem;
    color: #9ca3af;
  }

  :root.light-theme .post-meta {
    color: #8E8E93;
  }

  .meta-item {
    display: flex;
    align-items: center;
    gap: 0.375rem;
  }

  .meta-item ion-icon {
    font-size: 1rem;
  }

  .post-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: #d1d5db;
    margin: 0 0 1rem 0;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  :root.light-theme .post-title {
    color: #1D1D1F;
  }

  .post-excerpt {
    color: #9ca3af;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.6;
    margin: 0 0 1.5rem 0;
    flex: 1;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  :root.light-theme .post-excerpt {
    color: #6E6E73;
  }

  .post-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .author-info {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .author-avatar {
    width: 2rem;
    height: 2rem;
    background: linear-gradient(135deg, #8B5CF6, #EC4899);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  :root.light-theme .author-avatar {
    background: linear-gradient(135deg, #007AFF, #5856D6);
  }

  .author-avatar ion-icon {
    font-size: 0.875rem;
    color: white;
  }

  .author-name {
    font-size: 0.875rem;
    font-weight: 500;
    color: #d1d5db;
  }

  :root.light-theme .author-name {
    color: #424245;
  }

  .post-tags {
    display: flex;
    gap: 0.375rem;
    flex-wrap: wrap;
  }

  .tag {
    background: rgba(139, 92, 246, 0.2);
    border: 1px solid rgba(139, 92, 246, 0.3);
    padding: 0.125rem 0.5rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    color: #d1d5db;
  }

  :root.light-theme .tag {
    background: rgba(0, 122, 255, 0.1);
    border: 1px solid rgba(0, 122, 255, 0.2);
    color: #007AFF;
  }
</style>