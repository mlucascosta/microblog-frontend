<script lang="ts">
  import { posts } from '../../lib/stores';
  import type { Post } from '../../lib/types';

  $: deletedPosts = $posts.filter(post => post.status === 'deleted');

  function restorePost(postId: string) {
    if (confirm('Tem certeza que deseja restaurar este post?')) {
      posts.update(allPosts => 
        allPosts.map(post => 
          post.id === postId 
            ? { ...post, status: 'draft' as const }
            : post
        )
      );
    }
  }

  function permanentlyDelete(postId: string) {
    if (confirm('ATENÇÃO: Esta ação é irreversível! Tem certeza que deseja deletar permanentemente este post?')) {
      posts.update(allPosts => allPosts.filter(post => post.id !== postId));
    }
  }

  function restoreAll() {
    if (confirm(`Restaurar todos os ${deletedPosts.length} posts da lixeira?`)) {
      posts.update(allPosts => 
        allPosts.map(post => 
          post.status === 'deleted' 
            ? { ...post, status: 'draft' as const }
            : post
        )
      );
    }
  }

  function emptyTrash() {
    if (confirm('ATENÇÃO: Esta ação é irreversível! Tem certeza que deseja esvaziar a lixeira permanentemente?')) {
      posts.update(allPosts => allPosts.filter(post => post.status !== 'deleted'));
    }
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString('pt-BR');
  }

  function getTimeSinceDeleted(date: string) {
    const now = new Date();
    const deleted = new Date(date);
    const diff = now.getTime() - deleted.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) {
      return 'Hoje';
    } else if (days === 1) {
      return 'Ontem';
    } else {
      return `${days} dias atrás`;
    }
  }
</script>

<div class="deleted-posts">
  <!-- Header -->
  <div class="page-header">
    <div class="header-title">
      <h1>Posts Deletados</h1>
      <p>Gerencie posts na lixeira - restaure ou delete permanentemente</p>
    </div>
    
    {#if deletedPosts.length > 0}
      <div class="header-actions">
        <button class="btn-secondary" on:click={restoreAll}>
          <ion-icon name="refresh-outline"></ion-icon>
          Restaurar Todos
        </button>
        
        <button class="btn-danger" on:click={emptyTrash}>
          <ion-icon name="trash-outline"></ion-icon>
          Esvaziar Lixeira
        </button>
      </div>
    {/if}
  </div>

  <!-- Warning Notice -->
  {#if deletedPosts.length > 0}
    <div class="warning-notice">
      <div class="warning-icon">
        <ion-icon name="warning-outline"></ion-icon>
      </div>
      <div class="warning-content">
        <h3 class="warning-title">Atenção</h3>
        <p class="warning-text">
          Posts deletados permanentemente não podem ser recuperados. 
          Certifique-se antes de confirmar a exclusão definitiva.
        </p>
      </div>
    </div>
  {/if}

  <!-- Deleted Posts List -->
  {#if deletedPosts.length > 0}
    <div class="posts-list">
      {#each deletedPosts as post (post.id)}
        <div class="deleted-post-card">
          <div class="post-header">
            <div class="post-info">
              <h3 class="post-title">{post.title}</h3>
              <p class="post-excerpt">{post.excerpt}</p>
            </div>
            
            <div class="deletion-info">
              <div class="deletion-badge">
                <ion-icon name="trash-outline" class="deletion-icon"></ion-icon>
                <span>Deletado</span>
              </div>
            </div>
          </div>

          <div class="post-meta">
            <div class="meta-row">
              <div class="meta-item">
                <ion-icon name="person-outline" class="meta-icon"></ion-icon>
                <span>{post.author}</span>
              </div>
              
              <div class="meta-item">
                <ion-icon name="folder-outline" class="meta-icon"></ion-icon>
                <span>{post.category}</span>
              </div>
              
              <div class="meta-item">
                <ion-icon name="calendar-outline" class="meta-icon"></ion-icon>
                <span>Criado em {formatDate(post.date)}</span>
              </div>
              
              <div class="meta-item">
                <ion-icon name="time-outline" class="meta-icon"></ion-icon>
                <span>{post.readTime} min de leitura</span>
              </div>
            </div>

            <div class="deletion-time">
              <span class="deletion-label">Deletado:</span>
              <span class="deletion-date">{getTimeSinceDeleted(post.updatedAt)}</span>
            </div>
          </div>

          <div class="post-tags">
            {#each post.tags as tag}
              <span class="tag">#{tag}</span>
            {/each}
          </div>

          <div class="post-actions">
            <button 
              class="action-btn restore-btn"
              on:click={() => restorePost(post.id)}
            >
              <ion-icon name="refresh-outline"></ion-icon>
              Restaurar
            </button>
            
            <button 
              class="action-btn delete-btn"
              on:click={() => permanentlyDelete(post.id)}
            >
              <ion-icon name="trash-outline"></ion-icon>
              Deletar Permanentemente
            </button>
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <div class="empty-state">
      <div class="empty-icon">
        <ion-icon name="trash-outline"></ion-icon>
      </div>
      <h3>Lixeira vazia</h3>
      <p>Não há posts deletados no momento. Posts deletados aparecerão aqui.</p>
      <button 
        class="btn-primary"
        on:click={() => import('../../lib/stores').then(({ adminCurrentPage }) => adminCurrentPage.set('posts'))}
      >
        <ion-icon name="arrow-back-outline"></ion-icon>
        Voltar aos Posts
      </button>
    </div>
  {/if}

  <!-- Info Section -->
  <div class="info-section">
    <h2 class="section-title">Como funciona a lixeira</h2>
    <div class="info-grid">
      <div class="info-card">
        <div class="info-icon restore-icon">
          <ion-icon name="refresh-outline"></ion-icon>
        </div>
        <h3 class="info-title">Restaurar Posts</h3>
        <p class="info-description">
          Posts deletados podem ser restaurados a qualquer momento. 
          Eles voltarão como rascunhos.
        </p>
      </div>

      <div class="info-card">
        <div class="info-icon delete-icon">
          <ion-icon name="trash-outline"></ion-icon>
        </div>
        <h3 class="info-title">Exclusão Permanente</h3>
        <p class="info-description">
          A exclusão permanente remove o post definitivamente. 
          Esta ação não pode ser desfeita.
        </p>
      </div>

      <div class="info-card">
        <div class="info-icon bulk-icon">
          <ion-icon name="layers-outline"></ion-icon>
        </div>
        <h3 class="info-title">Ações em Lote</h3>
        <p class="info-description">
          Use "Restaurar Todos" ou "Esvaziar Lixeira" para 
          ações rápidas em múltiplos posts.
        </p>
      </div>
    </div>
  </div>
</div>

<style>
  .deleted-posts {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  /* Header */
  .page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
  }

  @media (max-width: 48rem) {
    .page-header {
      flex-direction: column;
      align-items: flex-start;
    }
  }

  .header-title h1 {
    font-size: 1.75rem;
    font-weight: 700;
    color: white;
    margin: 0 0 0.25rem 0;
    font-family: 'Source Serif Pro', serif;
  }

  .header-title p {
    color: #9ca3af;
    margin: 0;
  }

  .header-actions {
    display: flex;
    gap: 1rem;
  }

  .btn-secondary,
  .btn-danger,
  .btn-primary {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 0.5rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    white-space: nowrap;
  }

  .btn-secondary {
    background: rgba(75, 85, 99, 0.3);
    border: 0.0625rem solid rgba(75, 85, 99, 0.5);
    color: #d1d5db;
  }

  .btn-secondary:hover {
    background: rgba(139, 92, 246, 0.2);
    border-color: rgba(139, 92, 246, 0.5);
  }

  .btn-danger {
    background: rgba(239, 68, 68, 0.2);
    border: 0.0625rem solid rgba(239, 68, 68, 0.3);
    color: #ef4444;
  }

  .btn-danger:hover {
    background: rgba(239, 68, 68, 0.3);
    transform: translateY(-0.125rem);
  }

  .btn-primary {
    background: linear-gradient(45deg, #8B5CF6, #EC4899);
    color: white;
  }

  .btn-primary:hover {
    transform: translateY(-0.125rem);
    box-shadow: 0 0.5rem 1rem rgba(139, 92, 246, 0.3);
  }

  /* Warning Notice */
  .warning-notice {
    display: flex;
    align-items: center;
    gap: 1rem;
    background: rgba(245, 158, 11, 0.1);
    border: 0.0625rem solid rgba(245, 158, 11, 0.3);
    border-radius: 1rem;
    padding: 1.5rem;
  }

  .warning-icon {
    width: 3rem;
    height: 3rem;
    background: rgba(245, 158, 11, 0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .warning-icon ion-icon {
    font-size: 1.5rem;
    color: #f59e0b;
  }

  .warning-title {
    font-size: 1rem;
    font-weight: 600;
    color: #f59e0b;
    margin: 0 0 0.25rem 0;
  }

  .warning-text {
    color: #d1d5db;
    margin: 0;
    line-height: 1.5;
  }

  /* Posts List */
  .posts-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .deleted-post-card {
    background: rgba(26, 26, 35, 0.5);
    border: 0.0625rem solid rgba(75, 85, 99, 0.5);
    border-radius: 1rem;
    padding: 1.5rem;
    transition: all 0.3s ease;
  }

  .deleted-post-card:hover {
    border-color: rgba(239, 68, 68, 0.5);
  }

  .post-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 1rem;
  }

  @media (max-width: 48rem) {
    .post-header {
      flex-direction: column;
      gap: 1rem;
    }
  }

  .post-info {
    flex: 1;
    min-width: 0;
  }

  .post-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: white;
    margin: 0 0 0.5rem 0;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.4;
  }

  .post-excerpt {
    color: #9ca3af;
    font-size: 0.875rem;
    line-height: 1.5;
    margin: 0;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .deletion-info {
    flex-shrink: 0;
  }

  .deletion-badge {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: rgba(239, 68, 68, 0.2);
    border: 0.0625rem solid rgba(239, 68, 68, 0.3);
    padding: 0.5rem 1rem;
    border-radius: 9999px;
    font-size: 0.875rem;
    color: #ef4444;
  }

  .deletion-icon {
    font-size: 1rem;
  }

  .post-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1rem;
    gap: 1rem;
  }

  @media (max-width: 48rem) {
    .post-meta {
      flex-direction: column;
      align-items: flex-start;
    }
  }

  .meta-row {
    display: flex;
    gap: 1.5rem;
    flex-wrap: wrap;
  }

  @media (max-width: 48rem) {
    .meta-row {
      gap: 1rem;
    }
  }

  .meta-item {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    font-size: 0.875rem;
    color: #9ca3af;
  }

  .meta-icon {
    font-size: 1rem;
  }

  .deletion-time {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
  }

  .deletion-label {
    color: #9ca3af;
  }

  .deletion-date {
    color: #ef4444;
    font-weight: 500;
  }

  .post-tags {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-bottom: 1rem;
  }

  .tag {
    background: rgba(75, 85, 99, 0.3);
    border: 0.0625rem solid rgba(75, 85, 99, 0.5);
    padding: 0.25rem 0.5rem;
    border-radius: 0.375rem;
    font-size: 0.75rem;
    color: #9ca3af;
  }

  .post-actions {
    display: flex;
    gap: 1rem;
  }

  @media (max-width: 48rem) {
    .post-actions {
      flex-direction: column;
    }
  }

  .action-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 0.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    flex: 1;
  }

  .restore-btn {
    background: rgba(16, 185, 129, 0.2);
    color: #10b981;
    border: 0.0625rem solid rgba(16, 185, 129, 0.3);
  }

  .restore-btn:hover {
    background: rgba(16, 185, 129, 0.3);
    transform: translateY(-0.125rem);
  }

  .delete-btn {
    background: rgba(239, 68, 68, 0.2);
    color: #ef4444;
    border: 0.0625rem solid rgba(239, 68, 68, 0.3);
  }

  .delete-btn:hover {
    background: rgba(239, 68, 68, 0.3);
    transform: translateY(-0.125rem);
  }

  /* Empty State */
  .empty-state {
    text-align: center;
    padding: 4rem 2rem;
    background: rgba(26, 26, 35, 0.3);
    border: 0.0625rem solid rgba(75, 85, 99, 0.3);
    border-radius: 1rem;
  }

  .empty-icon {
    width: 4rem;
    height: 4rem;
    background: rgba(75, 85, 99, 0.3);
    border-radius: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
  }

  .empty-icon ion-icon {
    font-size: 2rem;
    color: #9ca3af;
  }

  .empty-state h3 {
    font-size: 1.25rem;
    font-weight: 600;
    color: white;
    margin: 0 0 0.5rem 0;
  }

  .empty-state p {
    color: #9ca3af;
    margin: 0 0 2rem 0;
  }

  /* Info Section */
  .section-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: white;
    margin: 0 0 1.5rem 0;
    font-family: 'Source Serif Pro', serif;
  }

  .info-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
    gap: 1rem;
  }

  .info-card {
    background: rgba(26, 26, 35, 0.3);
    border: 0.0625rem solid rgba(75, 85, 99, 0.3);
    border-radius: 1rem;
    padding: 1.5rem;
    text-align: center;
  }

  .info-icon {
    width: 3rem;
    height: 3rem;
    border-radius: 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
  }

  .restore-icon {
    background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(34, 197, 94, 0.2));
    border: 0.0625rem solid rgba(16, 185, 129, 0.3);
  }

  .delete-icon {
    background: linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(220, 38, 38, 0.2));
    border: 0.0625rem solid rgba(239, 68, 68, 0.3);
  }

  .bulk-icon {
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2));
    border: 0.0625rem solid rgba(139, 92, 246, 0.3);
  }

  .info-icon ion-icon {
    font-size: 1.5rem;
    color: #d1d5db;
  }

  .info-title {
    font-size: 1rem;
    font-weight: 600;
    color: white;
    margin: 0 0 0.5rem 0;
  }

  .info-description {
    font-size: 0.875rem;
    color: #9ca3af;
    margin: 0;
    line-height: 1.5;
  }
</style>