<script lang="ts">
  import { posts } from '../../lib/stores';
  import type { AdminStats } from '../../lib/types';

  // Mock stats - in real app would come from API
  $: stats = {
    totalPosts: $posts.length,
    publishedPosts: $posts.filter(p => p.status === 'published').length,
    draftPosts: $posts.filter(p => p.status === 'draft').length,
    scheduledPosts: $posts.filter(p => p.status === 'scheduled').length,
    totalComments: 42,
    pendingComments: 8,
    totalViews: 15420,
    totalLikes: 892
  } as AdminStats;

  const recentActivity = [
    { type: 'post', action: 'published', title: 'O Futuro da Tecnologia', time: '2 horas atrás' },
    { type: 'comment', action: 'approved', title: 'Comentário em "Minimalismo Digital"', time: '4 horas atrás' },
    { type: 'post', action: 'drafted', title: 'Nova reflexão sobre IA', time: '1 dia atrás' },
    { type: 'comment', action: 'pending', title: 'Novo comentário aguardando aprovação', time: '2 dias atrás' }
  ];
</script>

<div class="dashboard">
  <!-- Stats Cards -->
  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-icon posts-icon">
        <ion-icon name="document-text-outline"></ion-icon>
      </div>
      <div class="stat-content">
        <h3 class="stat-number">{stats.totalPosts}</h3>
        <p class="stat-label">Total de Posts</p>
        <div class="stat-breakdown">
          <span class="breakdown-item">{stats.publishedPosts} publicados</span>
          <span class="breakdown-item">{stats.draftPosts} rascunhos</span>
        </div>
      </div>
    </div>

    <div class="stat-card">
      <div class="stat-icon comments-icon">
        <ion-icon name="chatbubbles-outline"></ion-icon>
      </div>
      <div class="stat-content">
        <h3 class="stat-number">{stats.totalComments}</h3>
        <p class="stat-label">Comentários</p>
        <div class="stat-breakdown">
          <span class="breakdown-item">{stats.pendingComments} pendentes</span>
        </div>
      </div>
    </div>

    <div class="stat-card">
      <div class="stat-icon views-icon">
        <ion-icon name="eye-outline"></ion-icon>
      </div>
      <div class="stat-content">
        <h3 class="stat-number">{stats.totalViews.toLocaleString()}</h3>
        <p class="stat-label">Visualizações</p>
        <div class="stat-breakdown">
          <span class="breakdown-item">+12% este mês</span>
        </div>
      </div>
    </div>

    <div class="stat-card">
      <div class="stat-icon likes-icon">
        <ion-icon name="heart-outline"></ion-icon>
      </div>
      <div class="stat-content">
        <h3 class="stat-number">{stats.totalLikes}</h3>
        <p class="stat-label">Curtidas</p>
        <div class="stat-breakdown">
          <span class="breakdown-item">+8% este mês</span>
        </div>
      </div>
    </div>
  </div>

  <!-- Quick Actions -->
  <div class="quick-actions">
    <h2 class="section-title">Ações Rápidas</h2>
    <div class="actions-grid">
      <button class="action-card" on:click={() => import('../../lib/stores').then(({ adminCurrentPage }) => adminCurrentPage.set('editor'))}>
        <div class="action-icon">
          <ion-icon name="create-outline"></ion-icon>
        </div>
        <h3 class="action-title">Novo Post</h3>
        <p class="action-description">Criar um novo artigo</p>
      </button>

      <button class="action-card" on:click={() => import('../../lib/stores').then(({ adminCurrentPage }) => adminCurrentPage.set('posts'))}>
        <div class="action-icon">
          <ion-icon name="document-text-outline"></ion-icon>
        </div>
        <h3 class="action-title">Gerenciar Posts</h3>
        <p class="action-description">Ver todos os posts</p>
      </button>

      <button class="action-card" on:click={() => import('../../lib/stores').then(({ adminCurrentPage }) => adminCurrentPage.set('comments'))}>
        <div class="action-icon">
          <ion-icon name="chatbubbles-outline"></ion-icon>
        </div>
        <h3 class="action-title">Comentários</h3>
        <p class="action-description">Moderar comentários</p>
      </button>

      <button class="action-card" on:click={() => import('../../lib/stores').then(({ adminCurrentPage }) => adminCurrentPage.set('scheduled'))}>
        <div class="action-icon">
          <ion-icon name="time-outline"></ion-icon>
        </div>
        <h3 class="action-title">Agendados</h3>
        <p class="action-description">Posts programados</p>
      </button>
    </div>
  </div>

  <!-- Recent Activity -->
  <div class="recent-activity">
    <h2 class="section-title">Atividade Recente</h2>
    <div class="activity-list">
      {#each recentActivity as activity}
        <div class="activity-item">
          <div class="activity-icon {activity.type}-activity">
            <ion-icon name={activity.type === 'post' ? 'document-outline' : 'chatbubble-outline'}></ion-icon>
          </div>
          <div class="activity-content">
            <p class="activity-title">{activity.title}</p>
            <p class="activity-action">
              {activity.action === 'published' ? 'Publicado' : 
               activity.action === 'approved' ? 'Aprovado' :
               activity.action === 'drafted' ? 'Salvo como rascunho' :
               activity.action === 'pending' ? 'Aguardando aprovação' : activity.action}
            </p>
          </div>
          <div class="activity-time">
            <span>{activity.time}</span>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .dashboard {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .section-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: white;
    margin: 0 0 1.5rem 0;
    font-family: 'Source Serif Pro', serif;
  }

  /* Stats Grid */
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
    gap: 1.5rem;
  }

  .stat-card {
    background: rgba(26, 26, 35, 0.5);
    backdrop-filter: blur(0.5rem);
    border: 0.0625rem solid rgba(75, 85, 99, 0.5);
    border-radius: 1rem;
    padding: 1.5rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    transition: all 0.3s ease;
  }

  .stat-card:hover {
    border-color: rgba(139, 92, 246, 0.5);
    transform: translateY(-0.125rem);
  }

  .stat-icon {
    width: 3rem;
    height: 3rem;
    border-radius: 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .posts-icon {
    background: linear-gradient(135deg, #8B5CF6, #EC4899);
  }

  .comments-icon {
    background: linear-gradient(135deg, #EC4899, #06B6D4);
  }

  .views-icon {
    background: linear-gradient(135deg, #06B6D4, #10B981);
  }

  .likes-icon {
    background: linear-gradient(135deg, #10B981, #F59E0B);
  }

  .stat-icon ion-icon {
    font-size: 1.5rem;
    color: white;
  }

  .stat-content {
    flex: 1;
  }

  .stat-number {
    font-size: 2rem;
    font-weight: 700;
    color: white;
    margin: 0 0 0.25rem 0;
  }

  .stat-label {
    font-size: 0.875rem;
    color: #9ca3af;
    margin: 0 0 0.5rem 0;
  }

  .stat-breakdown {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
  }

  .breakdown-item {
    font-size: 0.75rem;
    color: #6b7280;
  }

  /* Quick Actions */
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

  .action-card .action-icon {
    width: 3rem;
    height: 3rem;
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2));
    border: 0.0625rem solid rgba(139, 92, 246, 0.3);
    border-radius: 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
    transition: all 0.3s ease;
  }

  .action-card:hover .action-icon {
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(236, 72, 153, 0.3));
    border-color: rgba(139, 92, 246, 0.5);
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

  /* Recent Activity */
  .activity-list {
    background: rgba(26, 26, 35, 0.3);
    border: 0.0625rem solid rgba(75, 85, 99, 0.3);
    border-radius: 1rem;
    overflow: hidden;
  }

  .activity-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem 1.5rem;
    border-bottom: 0.0625rem solid rgba(75, 85, 99, 0.2);
    transition: background 0.3s ease;
  }

  .activity-item:last-child {
    border-bottom: none;
  }

  .activity-item:hover {
    background: rgba(139, 92, 246, 0.05);
  }

  .activity-icon {
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .post-activity {
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2));
  }

  .comment-activity {
    background: linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(6, 182, 212, 0.2));
  }

  .activity-icon ion-icon {
    font-size: 1.125rem;
    color: #d1d5db;
  }

  .activity-content {
    flex: 1;
  }

  .activity-title {
    font-size: 0.875rem;
    font-weight: 500;
    color: white;
    margin: 0 0 0.25rem 0;
  }

  .activity-action {
    font-size: 0.75rem;
    color: #9ca3af;
    margin: 0;
  }

  .activity-time {
    font-size: 0.75rem;
    color: #6b7280;
  }
</style>