<script lang="ts">
  import { posts } from '../../lib/stores';
  import type { Post } from '../../lib/types';

  $: scheduledPosts = $posts.filter(post => post.status === 'scheduled');

  function publishNow(postId: string) {
    if (confirm('Tem certeza que deseja publicar este post agora?')) {
      posts.update(allPosts => 
        allPosts.map(post => 
          post.id === postId 
            ? { 
                ...post, 
                status: 'published',
                date: new Date().toISOString().split('T')[0],
                scheduledDate: undefined
              }
            : post
        )
      );
    }
  }

  function editSchedule(post: Post) {
    const newDate = prompt('Nova data de agendamento (YYYY-MM-DDTHH:MM):', post.scheduledDate);
    if (newDate) {
      posts.update(allPosts => 
        allPosts.map(p => 
          p.id === post.id 
            ? { ...p, scheduledDate: newDate }
            : p
        )
      );
    }
  }

  function cancelSchedule(postId: string) {
    if (confirm('Tem certeza que deseja cancelar o agendamento?')) {
      posts.update(allPosts => 
        allPosts.map(post => 
          post.id === postId 
            ? { 
                ...post, 
                status: 'draft',
                scheduledDate: undefined
              }
            : post
        )
      );
    }
  }

  function formatScheduledDate(date: string) {
    return new Date(date).toLocaleString('pt-BR');
  }

  function getTimeUntilPublish(date: string) {
    const now = new Date();
    const scheduled = new Date(date);
    const diff = scheduled.getTime() - now.getTime();
    
    if (diff <= 0) {
      return 'Pronto para publicar';
    }
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) {
      return `${days}d ${hours}h`;
    } else if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else {
      return `${minutes}m`;
    }
  }

  function isReadyToPublish(date: string) {
    return new Date(date) <= new Date();
  }

  function publishReadyPosts() {
    const readyPosts = scheduledPosts.filter(post => 
      post.scheduledDate && isReadyToPublish(post.scheduledDate)
    );
    if (readyPosts.length > 0) {
      if (confirm(`Publicar ${readyPosts.length} post(s) pronto(s)?`)) {
        posts.update(allPosts => 
          allPosts.map(post => 
            readyPosts.some(rp => rp.id === post.id)
              ? { 
                  ...post, 
                  status: 'published',
                  date: new Date().toISOString().split('T')[0],
                  scheduledDate: undefined
                }
              : post
          )
        );
      }
    } else {
      alert('Nenhum post pronto para publicação.');
    }
  }
</script>

<div class="scheduled-posts">
  <!-- Header -->
  <div class="page-header">
    <div class="header-title">
      <h1>Posts Agendados</h1>
      <p>Gerencie posts programados para publicação automática</p>
    </div>
    
    <div class="header-stats">
      <div class="stat-card">
        <div class="stat-number">{scheduledPosts.length}</div>
        <div class="stat-label">Total Agendados</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-number">
          {scheduledPosts.filter(post => post.scheduledDate && isReadyToPublish(post.scheduledDate)).length}
        </div>
        <div class="stat-label">Prontos</div>
      </div>
    </div>
  </div>

  <!-- Scheduled Posts List -->
  {#if scheduledPosts.length > 0}
    <div class="posts-grid">
      {#each scheduledPosts as post (post.id)}
        <div class="scheduled-post-card">
          <div class="post-header">
            <div class="post-status">
              <div class="status-indicator {isReadyToPublish(post.scheduledDate) ? 'ready' : 'waiting'}">
                <ion-icon name={isReadyToPublish(post.scheduledDate) ? 'checkmark-circle' : 'time'}></ion-icon>
              </div>
              <div class="status-text">
                <span class="status-label">
                  {isReadyToPublish(post.scheduledDate) ? 'Pronto para publicar' : 'Agendado'}
                </span>
                <span class="time-remaining">
                  {getTimeUntilPublish(post.scheduledDate)}
                </span>
              </div>
            </div>
            
            <div class="post-category">
              <span class="category-badge">{post.category}</span>
            </div>
          </div>

          <div class="post-content">
            <h3 class="post-title">{post.title}</h3>
            <p class="post-excerpt">{post.excerpt}</p>
            
            <div class="post-meta">
              <div class="meta-item">
                <ion-icon name="person-outline" class="meta-icon"></ion-icon>
                <span>{post.author}</span>
              </div>
              <div class="meta-item">
                <ion-icon name="time-outline" class="meta-icon"></ion-icon>
                <span>{post.readTime} min</span>
              </div>
            </div>
          </div>

          <div class="schedule-info">
            <div class="schedule-details">
              <ion-icon name="calendar-outline" class="schedule-icon"></ion-icon>
              <div class="schedule-text">
                <span class="schedule-label">Publicação agendada para:</span>
                <span class="schedule-date">{formatScheduledDate(post.scheduledDate)}</span>
              </div>
            </div>
          </div>

          <div class="post-actions">
            {#if isReadyToPublish(post.scheduledDate)}
              <button 
                class="action-btn publish-btn"
                on:click={() => publishNow(post.id)}
              >
                <ion-icon name="rocket-outline"></ion-icon>
                Publicar Agora
              </button>
            {/if}
            
            <button 
              class="action-btn edit-btn"
              on:click={() => editSchedule(post)}
            >
              <ion-icon name="create-outline"></ion-icon>
              Editar Data
            </button>
            
            <button 
              class="action-btn cancel-btn"
              on:click={() => cancelSchedule(post.id)}
            >
              <ion-icon name="close-outline"></ion-icon>
              Cancelar
            </button>
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <div class="empty-state">
      <div class="empty-icon">
        <ion-icon name="time-outline"></ion-icon>
      </div>
      <h3>Nenhum post agendado</h3>
      <p>Você não tem posts programados para publicação automática.</p>
      <button 
        class="btn-primary"
        on:click={() => import('../../lib/stores').then(({ adminCurrentPage, selectedAdminPost }) => {
          selectedAdminPost.set(null);
          adminCurrentPage.set('editor');
        })}
      >
        <ion-icon name="add-outline"></ion-icon>
        Criar Post Agendado
      </button>
    </div>
  {/if}

  <!-- Quick Actions -->
  <div class="quick-actions">
    <h2 class="section-title">Ações Rápidas</h2>
    <div class="actions-grid">
      <button 
        class="action-card"
        on:click={publishReadyPosts}
      >
        <div class="action-icon publish-icon">
          <ion-icon name="rocket-outline"></ion-icon>
        </div>
        <h3 class="action-title">Publicar Prontos</h3>
        <p class="action-description">
          {scheduledPosts.filter(post => post.scheduledDate && isReadyToPublish(post.scheduledDate)).length} posts prontos
        </p>
      </button>

      <button 
        class="action-card"
        on:click={() => import('../../lib/stores').then(({ adminCurrentPage, selectedAdminPost }) => {
          selectedAdminPost.set(null);
          adminCurrentPage.set('editor');
        })}
      >
        <div class="action-icon schedule-icon">
          <ion-icon name="calendar-outline"></ion-icon>
        </div>
        <h3 class="action-title">Agendar Novo</h3>
        <p class="action-description">Criar post agendado</p>
      </button>
    </div>
  </div>
</div>

<style>
  .scheduled-posts {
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

  .header-stats {
    display: flex;
    gap: 1rem;
  }

  .stat-card {
    background: rgba(26, 26, 35, 0.5);
    border: 0.0625rem solid rgba(75, 85, 99, 0.5);
    border-radius: 0.75rem;
    padding: 1rem 1.5rem;
    text-align: center;
    min-width: 5rem;
  }

  .stat-number {
    font-size: 1.5rem;
    font-weight: 700;
    color: #8B5CF6;
    display: block;
  }

  .stat-label {
    font-size: 0.75rem;
    color: #9ca3af;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  /* Posts Grid */
  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(20rem, 1fr));
    gap: 1.5rem;
  }

  .scheduled-post-card {
    background: rgba(26, 26, 35, 0.5);
    border: 0.0625rem solid rgba(75, 85, 99, 0.5);
    border-radius: 1rem;
    padding: 1.5rem;
    transition: all 0.3s ease;
  }

  .scheduled-post-card:hover {
    border-color: rgba(139, 92, 246, 0.5);
    transform: translateY(-0.125rem);
  }

  .post-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1rem;
  }

  .post-status {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .status-indicator {
    width: 2rem;
    height: 2rem;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .status-indicator.ready {
    background: rgba(16, 185, 129, 0.2);
    color: #10b981;
  }

  .status-indicator.waiting {
    background: rgba(245, 158, 11, 0.2);
    color: #f59e0b;
  }

  .status-indicator ion-icon {
    font-size: 1rem;
  }

  .status-text {
    display: flex;
    flex-direction: column;
  }

  .status-label {
    font-size: 0.875rem;
    font-weight: 500;
    color: white;
  }

  .time-remaining {
    font-size: 0.75rem;
    color: #9ca3af;
  }

  .category-badge {
    background: linear-gradient(45deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2));
    border: 0.0625rem solid rgba(139, 92, 246, 0.3);
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    color: #d1d5db;
  }

  .post-content {
    margin-bottom: 1rem;
  }

  .post-title {
    font-size: 1.125rem;
    font-weight: 600;
    color: white;
    margin: 0 0 0.5rem 0;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.4;
  }

  .post-excerpt {
    color: #d1d5db;
    font-size: 0.875rem;
    line-height: 1.5;
    margin: 0 0 1rem 0;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .post-meta {
    display: flex;
    gap: 1rem;
  }

  .meta-item {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    font-size: 0.75rem;
    color: #9ca3af;
  }

  .meta-icon {
    font-size: 0.875rem;
  }

  .schedule-info {
    background: rgba(45, 45, 58, 0.5);
    border: 0.0625rem solid rgba(75, 85, 99, 0.3);
    border-radius: 0.5rem;
    padding: 1rem;
    margin-bottom: 1rem;
  }

  .schedule-details {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .schedule-icon {
    font-size: 1.25rem;
    color: #8B5CF6;
  }

  .schedule-text {
    display: flex;
    flex-direction: column;
  }

  .schedule-label {
    font-size: 0.75rem;
    color: #9ca3af;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .schedule-date {
    font-size: 0.875rem;
    font-weight: 500;
    color: white;
  }

  .post-actions {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
  }

  .action-btn {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    padding: 0.5rem 0.75rem;
    border: none;
    border-radius: 0.375rem;
    font-size: 0.75rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    flex: 1;
    justify-content: center;
    min-width: fit-content;
  }

  .publish-btn {
    background: rgba(16, 185, 129, 0.2);
    color: #10b981;
    border: 0.0625rem solid rgba(16, 185, 129, 0.3);
  }

  .publish-btn:hover {
    background: rgba(16, 185, 129, 0.3);
  }

  .edit-btn {
    background: rgba(139, 92, 246, 0.2);
    color: #8B5CF6;
    border: 0.0625rem solid rgba(139, 92, 246, 0.3);
  }

  .edit-btn:hover {
    background: rgba(139, 92, 246, 0.3);
  }

  .cancel-btn {
    background: rgba(239, 68, 68, 0.2);
    color: #ef4444;
    border: 0.0625rem solid rgba(239, 68, 68, 0.3);
  }

  .cancel-btn:hover {
    background: rgba(239, 68, 68, 0.3);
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

  .btn-primary {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    background: linear-gradient(45deg, #8B5CF6, #EC4899);
    border: none;
    border-radius: 0.5rem;
    color: white;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .btn-primary:hover {
    transform: translateY(-0.125rem);
    box-shadow: 0 0.5rem 1rem rgba(139, 92, 246, 0.3);
  }

  /* Quick Actions */
  .section-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: white;
    margin: 0 0 1rem 0;
    font-family: 'Source Serif Pro', serif;
  }

  .actions-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
    gap: 1rem;
  }

  .action-card {
    background: rgba(26, 26, 35, 0.3);
    border: 0.0625rem solid rgba(75, 85, 99, 0.3);
    border-radius: 1rem;
    padding: 1.5rem;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .action-card:hover {
    background: rgba(139, 92, 246, 0.1);
    border-color: rgba(139, 92, 246, 0.5);
    transform: translateY(-0.125rem);
  }

  .action-icon {
    width: 3rem;
    height: 3rem;
    border-radius: 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
    transition: all 0.3s ease;
  }

  .publish-icon {
    background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(34, 197, 94, 0.2));
    border: 0.0625rem solid rgba(16, 185, 129, 0.3);
  }

  .schedule-icon {
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2));
    border: 0.0625rem solid rgba(139, 92, 246, 0.3);
  }

  .action-card:hover .action-icon {
    transform: scale(1.1);
  }

  .action-icon ion-icon {
    font-size: 1.5rem;
    color: #d1d5db;
  }

  .action-title {
    font-size: 1rem;
    font-weight: 600;
    color: white;
    margin: 0 0 0.5rem 0;
  }

  .action-description {
    font-size: 0.875rem;
    color: #9ca3af;
    margin: 0;
  }
</style>