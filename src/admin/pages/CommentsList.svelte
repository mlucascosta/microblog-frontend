<script lang="ts">
  import type { Comment } from '../../lib/types';

  // Mock comments data
  let comments: Comment[] = [
    {
      id: '1',
      postId: '1',
      author: 'João Silva',
      email: 'joao@email.com',
      content: 'Excelente artigo! Muito bem explicado sobre o futuro da tecnologia.',
      date: '2025-01-15T10:30:00Z',
      status: 'approved'
    },
    {
      id: '2',
      postId: '1',
      author: 'Maria Santos',
      email: 'maria@email.com',
      content: 'Concordo plenamente. A tecnologia está evoluindo muito rapidamente.',
      date: '2025-01-15T14:20:00Z',
      status: 'pending'
    },
    {
      id: '3',
      postId: '2',
      author: 'Pedro Costa',
      email: 'pedro@email.com',
      content: 'O minimalismo digital é realmente importante nos dias de hoje.',
      date: '2025-01-14T16:45:00Z',
      status: 'approved'
    },
    {
      id: '4',
      postId: '3',
      author: 'Ana Oliveira',
      email: 'ana@email.com',
      content: 'Spam comment with suspicious links...',
      date: '2025-01-13T09:15:00Z',
      status: 'spam'
    }
  ];

  let searchQuery = '';
  let statusFilter = '';
  let sortBy = 'date';
  let sortOrder = 'desc';

  $: filteredComments = comments
    .filter(comment => {
      const matchesSearch = !searchQuery || 
        comment.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        comment.content.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = !statusFilter || comment.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];
      
      if (sortBy === 'date') {
        aValue = new Date(a.date).getTime();
        bValue = new Date(b.date).getTime();
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  function approveComment(commentId: string) {
    comments = comments.map(comment => 
      comment.id === commentId 
        ? { ...comment, status: 'approved' as const }
        : comment
    );
  }

  function rejectComment(commentId: string) {
    comments = comments.map(comment => 
      comment.id === commentId 
        ? { ...comment, status: 'spam' as const }
        : comment
    );
  }

  function deleteComment(commentId: string) {
    if (confirm('Tem certeza que deseja deletar este comentário?')) {
      comments = comments.filter(comment => comment.id !== commentId);
    }
  }

  function getStatusColor(status: string) {
    switch (status) {
      case 'approved': return 'status-approved';
      case 'pending': return 'status-pending';
      case 'spam': return 'status-spam';
      default: return 'status-pending';
    }
  }

  function getStatusLabel(status: string) {
    switch (status) {
      case 'approved': return 'Aprovado';
      case 'pending': return 'Pendente';
      case 'spam': return 'Spam';
      default: return status;
    }
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleString('pt-BR');
  }

  function getPostTitle(postId: string) {
    // In a real app, this would fetch from posts store
    const postTitles = {
      '1': 'O Futuro da Tecnologia',
      '2': 'Minimalismo Digital',
      '3': 'Neon Dreams'
    };
    return postTitles[postId] || 'Post não encontrado';
  }
</script>

<div class="comments-list">
  <!-- Header -->
  <div class="list-header">
    <div class="header-title">
      <h1>Gerenciar Comentários</h1>
      <p>Total: {filteredComments.length} comentários</p>
    </div>
    
    <div class="header-stats">
      <div class="stat-item">
        <span class="stat-number">{comments.filter(c => c.status === 'pending').length}</span>
        <span class="stat-label">Pendentes</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">{comments.filter(c => c.status === 'approved').length}</span>
        <span class="stat-label">Aprovados</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">{comments.filter(c => c.status === 'spam').length}</span>
        <span class="stat-label">Spam</span>
      </div>
    </div>
  </div>

  <!-- Filters -->
  <div class="filters-section">
    <div class="filters-row">
      <div class="search-input">
        <ion-icon name="search-outline" class="search-icon"></ion-icon>
        <input
          type="text"
          placeholder="Buscar comentários..."
          bind:value={searchQuery}
        />
      </div>

      <select bind:value={statusFilter} class="filter-select">
        <option value="">Todos os status</option>
        <option value="approved">Aprovados</option>
        <option value="pending">Pendentes</option>
        <option value="spam">Spam</option>
      </select>

      <select bind:value={sortBy} class="filter-select">
        <option value="date">Data</option>
        <option value="author">Autor</option>
        <option value="status">Status</option>
      </select>

      <button 
        class="sort-order-btn"
        on:click={() => sortOrder = sortOrder === 'asc' ? 'desc' : 'asc'}
      >
        <ion-icon name={sortOrder === 'asc' ? 'arrow-up-outline' : 'arrow-down-outline'}></ion-icon>
      </button>
    </div>
  </div>

  <!-- Comments List -->
  <div class="comments-container">
    {#each filteredComments as comment (comment.id)}
      <div class="comment-card">
        <div class="comment-header">
          <div class="comment-author">
            <div class="author-avatar">
              <ion-icon name="person" class="avatar-icon"></ion-icon>
            </div>
            <div class="author-info">
              <h3 class="author-name">{comment.author}</h3>
              <p class="author-email">{comment.email}</p>
            </div>
          </div>
          
          <div class="comment-meta">
            <span class="comment-date">{formatDate(comment.date)}</span>
            <span class="status-badge {getStatusColor(comment.status)}">
              {getStatusLabel(comment.status)}
            </span>
          </div>
        </div>

        <div class="comment-body">
          <div class="post-reference">
            <ion-icon name="document-outline" class="post-icon"></ion-icon>
            <span>Em: {getPostTitle(comment.postId)}</span>
          </div>
          
          <div class="comment-content">
            {comment.content}
          </div>
        </div>

        <div class="comment-actions">
          {#if comment.status === 'pending'}
            <button 
              class="action-btn approve-btn"
              on:click={() => approveComment(comment.id)}
            >
              <ion-icon name="checkmark-outline"></ion-icon>
              Aprovar
            </button>
            
            <button 
              class="action-btn reject-btn"
              on:click={() => rejectComment(comment.id)}
            >
              <ion-icon name="close-outline"></ion-icon>
              Rejeitar
            </button>
          {:else if comment.status === 'approved'}
            <button 
              class="action-btn reject-btn"
              on:click={() => rejectComment(comment.id)}
            >
              <ion-icon name="ban-outline"></ion-icon>
              Marcar como Spam
            </button>
          {:else if comment.status === 'spam'}
            <button 
              class="action-btn approve-btn"
              on:click={() => approveComment(comment.id)}
            >
              <ion-icon name="checkmark-outline"></ion-icon>
              Aprovar
            </button>
          {/if}
          
          <button 
            class="action-btn delete-btn"
            on:click={() => deleteComment(comment.id)}
          >
            <ion-icon name="trash-outline"></ion-icon>
            Deletar
          </button>
        </div>
      </div>
    {/each}
  </div>

  {#if filteredComments.length === 0}
    <div class="empty-state">
      <div class="empty-icon">
        <ion-icon name="chatbubbles-outline"></ion-icon>
      </div>
      <h3>Nenhum comentário encontrado</h3>
      <p>Não há comentários que correspondam aos filtros selecionados.</p>
    </div>
  {/if}
</div>

<style>
  .comments-list {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  /* Header */
  .list-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
  }

  @media (max-width: 48rem) {
    .list-header {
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
    gap: 2rem;
  }

  @media (max-width: 48rem) {
    .header-stats {
      gap: 1rem;
    }
  }

  .stat-item {
    text-align: center;
  }

  .stat-number {
    display: block;
    font-size: 1.5rem;
    font-weight: 700;
    color: #8B5CF6;
  }

  .stat-label {
    font-size: 0.75rem;
    color: #9ca3af;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  /* Filters */
  .filters-section {
    background: rgba(26, 26, 35, 0.5);
    border: 0.0625rem solid rgba(75, 85, 99, 0.5);
    border-radius: 1rem;
    padding: 1.5rem;
  }

  .filters-row {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr auto;
    gap: 1rem;
    align-items: center;
  }

  @media (max-width: 64rem) {
    .filters-row {
      grid-template-columns: 1fr;
    }
  }

  .search-input {
    position: relative;
    display: flex;
    align-items: center;
  }

  .search-icon {
    position: absolute;
    left: 1rem;
    color: #9ca3af;
    font-size: 1rem;
    z-index: 1;
  }

  .search-input input {
    width: 100%;
    padding: 0.75rem 1rem 0.75rem 2.5rem;
    background: rgba(45, 45, 58, 0.5);
    border: 0.0625rem solid rgba(75, 85, 99, 0.5);
    border-radius: 0.5rem;
    color: white;
    font-size: 0.875rem;
  }

  .search-input input:focus {
    outline: none;
    border-color: #8B5CF6;
    box-shadow: 0 0 0 0.125rem rgba(139, 92, 246, 0.2);
  }

  .filter-select {
    padding: 0.75rem 1rem;
    background: rgba(45, 45, 58, 0.5);
    border: 0.0625rem solid rgba(75, 85, 99, 0.5);
    border-radius: 0.5rem;
    color: white;
    font-size: 0.875rem;
    cursor: pointer;
  }

  .filter-select:focus {
    outline: none;
    border-color: #8B5CF6;
    box-shadow: 0 0 0 0.125rem rgba(139, 92, 246, 0.2);
  }

  .sort-order-btn {
    width: 2.5rem;
    height: 2.5rem;
    background: rgba(75, 85, 99, 0.3);
    border: 0.0625rem solid rgba(75, 85, 99, 0.5);
    border-radius: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .sort-order-btn:hover {
    background: rgba(139, 92, 246, 0.2);
    border-color: rgba(139, 92, 246, 0.5);
  }

  .sort-order-btn ion-icon {
    color: #d1d5db;
    font-size: 1rem;
  }

  /* Comments Container */
  .comments-container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .comment-card {
    background: rgba(26, 26, 35, 0.5);
    border: 0.0625rem solid rgba(75, 85, 99, 0.5);
    border-radius: 1rem;
    padding: 1.5rem;
    transition: all 0.3s ease;
  }

  .comment-card:hover {
    border-color: rgba(139, 92, 246, 0.5);
  }

  .comment-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1rem;
  }

  @media (max-width: 48rem) {
    .comment-header {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.5rem;
    }
  }

  .comment-author {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .author-avatar {
    width: 2.5rem;
    height: 2.5rem;
    background: linear-gradient(135deg, #8B5CF6, #EC4899);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .avatar-icon {
    font-size: 1.125rem;
    color: white;
  }

  .author-name {
    font-size: 1rem;
    font-weight: 600;
    color: white;
    margin: 0;
  }

  .author-email {
    font-size: 0.875rem;
    color: #9ca3af;
    margin: 0;
  }

  .comment-meta {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .comment-date {
    font-size: 0.875rem;
    color: #9ca3af;
  }

  .status-badge {
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 500;
  }

  .status-approved {
    background: rgba(16, 185, 129, 0.2);
    color: #10b981;
    border: 0.0625rem solid rgba(16, 185, 129, 0.3);
  }

  .status-pending {
    background: rgba(245, 158, 11, 0.2);
    color: #f59e0b;
    border: 0.0625rem solid rgba(245, 158, 11, 0.3);
  }

  .status-spam {
    background: rgba(239, 68, 68, 0.2);
    color: #ef4444;
    border: 0.0625rem solid rgba(239, 68, 68, 0.3);
  }

  .comment-body {
    margin-bottom: 1rem;
  }

  .post-reference {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    color: #9ca3af;
    margin-bottom: 0.75rem;
  }

  .post-icon {
    font-size: 1rem;
  }

  .comment-content {
    color: #d1d5db;
    line-height: 1.6;
    font-family: 'Source Serif Pro', serif;
  }

  .comment-actions {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
  }

  .action-btn {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 0.375rem;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .approve-btn {
    background: rgba(16, 185, 129, 0.2);
    color: #10b981;
    border: 0.0625rem solid rgba(16, 185, 129, 0.3);
  }

  .approve-btn:hover {
    background: rgba(16, 185, 129, 0.3);
  }

  .reject-btn {
    background: rgba(239, 68, 68, 0.2);
    color: #ef4444;
    border: 0.0625rem solid rgba(239, 68, 68, 0.3);
  }

  .reject-btn:hover {
    background: rgba(239, 68, 68, 0.3);
  }

  .delete-btn {
    background: rgba(75, 85, 99, 0.3);
    color: #9ca3af;
    border: 0.0625rem solid rgba(75, 85, 99, 0.5);
  }

  .delete-btn:hover {
    background: rgba(239, 68, 68, 0.2);
    color: #ef4444;
    border-color: rgba(239, 68, 68, 0.3);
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
    margin: 0;
  }
</style>