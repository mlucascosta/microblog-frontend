<script lang="ts">
  import { posts, adminCurrentPage, selectedAdminPost } from '../../lib/stores';
  import type { Post } from '../../lib/types';

  let searchQuery = '';
  let statusFilter = '';
  let categoryFilter = '';
  let sortBy = 'date';
  let sortOrder = 'desc';

  $: filteredPosts = $posts
    .filter(post => {
      const matchesSearch = !searchQuery || 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = !statusFilter || post.status === statusFilter;
      const matchesCategory = !categoryFilter || post.category === categoryFilter;
      
      return matchesSearch && matchesStatus && matchesCategory;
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

  $: categories = [...new Set($posts.map(post => post.category))];

  function editPost(post: Post) {
    selectedAdminPost.set(post);
    adminCurrentPage.set('editor');
  }

  function duplicatePost(post: Post) {
    const newPost = {
      ...post,
      id: Date.now().toString(),
      title: `${post.title} (Cópia)`,
      status: 'draft' as const,
      date: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    posts.update(allPosts => [...allPosts, newPost]);
  }

  function deletePost(postId: string) {
    if (confirm('Tem certeza que deseja mover este post para a lixeira?')) {
      posts.update(allPosts => 
        allPosts.map(post => 
          post.id === postId 
            ? { ...post, status: 'deleted' as const }
            : post
        )
      );
    }
  }

  function toggleStatus(post: Post) {
    const newStatus = post.status === 'published' ? 'draft' : 'published';
    posts.update(allPosts => 
      allPosts.map(p => 
        p.id === post.id 
          ? { ...p, status: newStatus }
          : p
      )
    );
  }

  function getStatusColor(status: string) {
    switch (status) {
      case 'published': return 'status-published';
      case 'draft': return 'status-draft';
      case 'private': return 'status-private';
      case 'scheduled': return 'status-scheduled';
      default: return 'status-draft';
    }
  }

  function getStatusLabel(status: string) {
    switch (status) {
      case 'published': return 'Publicado';
      case 'draft': return 'Rascunho';
      case 'private': return 'Privado';
      case 'scheduled': return 'Agendado';
      default: return status;
    }
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString('pt-BR');
  }
</script>

<div class="posts-list">
  <!-- Header -->
  <div class="list-header">
    <div class="header-title">
      <h1>Gerenciar Posts</h1>
      <p>Total: {filteredPosts.length} posts</p>
    </div>
    
    <button 
      class="btn-primary"
      on:click={() => {
        selectedAdminPost.set(null);
        adminCurrentPage.set('editor');
      }}
    >
      <ion-icon name="add-outline"></ion-icon>
      Novo Post
    </button>
  </div>

  <!-- Filters -->
  <div class="filters-section">
    <div class="filters-row">
      <div class="search-input">
        <ion-icon name="search-outline" class="search-icon"></ion-icon>
        <input
          type="text"
          placeholder="Buscar posts..."
          bind:value={searchQuery}
        />
      </div>

      <select bind:value={statusFilter} class="filter-select">
        <option value="">Todos os status</option>
        <option value="published">Publicados</option>
        <option value="draft">Rascunhos</option>
        <option value="private">Privados</option>
        <option value="scheduled">Agendados</option>
      </select>

      <select bind:value={categoryFilter} class="filter-select">
        <option value="">Todas as categorias</option>
        {#each categories as category}
          <option value={category}>{category}</option>
        {/each}
      </select>

      <select bind:value={sortBy} class="filter-select">
        <option value="date">Data</option>
        <option value="title">Título</option>
        <option value="author">Autor</option>
      </select>

      <button 
        class="sort-order-btn"
        on:click={() => sortOrder = sortOrder === 'asc' ? 'desc' : 'asc'}
      >
        <ion-icon name={sortOrder === 'asc' ? 'arrow-up-outline' : 'arrow-down-outline'}></ion-icon>
      </button>
    </div>
  </div>

  <!-- Posts Table -->
  <div class="posts-table">
    <div class="table-header">
      <div class="col-title">Título</div>
      <div class="col-author">Autor</div>
      <div class="col-category">Categoria</div>
      <div class="col-status">Status</div>
      <div class="col-date">Data</div>
      <div class="col-actions">Ações</div>
    </div>

    <div class="table-body">
      {#each filteredPosts as post (post.id)}
        <div class="table-row">
          <div class="col-title">
            <div class="post-title-cell">
              <h3 class="post-title">{post.title}</h3>
              <p class="post-excerpt">{post.excerpt}</p>
            </div>
          </div>
          
          <div class="col-author">
            <div class="author-cell">
              <ion-icon name="person-circle-outline" class="author-icon"></ion-icon>
              {post.author}
            </div>
          </div>
          
          <div class="col-category">
            <span class="category-badge">{post.category}</span>
          </div>
          
          <div class="col-status">
            <button 
              class="status-badge {getStatusColor(post.status)}"
              on:click={() => toggleStatus(post)}
            >
              {getStatusLabel(post.status)}
            </button>
          </div>
          
          <div class="col-date">
            <div class="date-cell">
              <span class="date-main">{formatDate(post.date)}</span>
              <span class="read-time">{post.readTime} min</span>
            </div>
          </div>
          
          <div class="col-actions">
            <div class="actions-cell">
              <button 
                class="action-btn edit-btn"
                on:click={() => editPost(post)}
                title="Editar"
              >
                <ion-icon name="create-outline"></ion-icon>
              </button>
              
              <button 
                class="action-btn duplicate-btn"
                on:click={() => duplicatePost(post)}
                title="Duplicar"
              >
                <ion-icon name="copy-outline"></ion-icon>
              </button>
              
              <button 
                class="action-btn delete-btn"
                on:click={() => deletePost(post.id)}
                title="Deletar"
              >
                <ion-icon name="trash-outline"></ion-icon>
              </button>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>

  {#if filteredPosts.length === 0}
    <div class="empty-state">
      <div class="empty-icon">
        <ion-icon name="document-outline"></ion-icon>
      </div>
      <h3>Nenhum post encontrado</h3>
      <p>Tente ajustar os filtros ou criar um novo post.</p>
      <button 
        class="btn-primary"
        on:click={() => {
          selectedAdminPost.set(null);
          adminCurrentPage.set('editor');
        }}
      >
        <ion-icon name="add-outline"></ion-icon>
        Criar Primeiro Post
      </button>
    </div>
  {/if}
</div>

<style>
  .posts-list {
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
    white-space: nowrap;
  }

  .btn-primary:hover {
    transform: translateY(-0.125rem);
    box-shadow: 0 0.5rem 1rem rgba(139, 92, 246, 0.3);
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
    grid-template-columns: 2fr 1fr 1fr 1fr auto;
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

  /* Table */
  .posts-table {
    background: rgba(26, 26, 35, 0.5);
    border: 0.0625rem solid rgba(75, 85, 99, 0.5);
    border-radius: 1rem;
    overflow: hidden;
  }

  .table-header {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr;
    gap: 1rem;
    padding: 1rem 1.5rem;
    background: rgba(45, 45, 58, 0.5);
    border-bottom: 0.0625rem solid rgba(75, 85, 99, 0.3);
    font-size: 0.875rem;
    font-weight: 600;
    color: #d1d5db;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  @media (max-width: 64rem) {
    .table-header {
      display: none;
    }
  }

  .table-body {
    display: flex;
    flex-direction: column;
  }

  .table-row {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr;
    gap: 1rem;
    padding: 1.5rem;
    border-bottom: 0.0625rem solid rgba(75, 85, 99, 0.2);
    align-items: center;
    transition: background 0.3s ease;
  }

  .table-row:hover {
    background: rgba(139, 92, 246, 0.05);
  }

  .table-row:last-child {
    border-bottom: none;
  }

  @media (max-width: 64rem) {
    .table-row {
      grid-template-columns: 1fr;
      gap: 1rem;
      padding: 1rem;
    }
  }

  /* Table Cells */
  .post-title-cell {
    min-width: 0;
  }

  .post-title {
    font-size: 1rem;
    font-weight: 600;
    color: white;
    margin: 0 0 0.25rem 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .post-excerpt {
    font-size: 0.875rem;
    color: #9ca3af;
    margin: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .author-cell {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #d1d5db;
    font-size: 0.875rem;
  }

  .author-icon {
    font-size: 1.125rem;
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

  .status-badge {
    padding: 0.375rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 500;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .status-published {
    background: rgba(16, 185, 129, 0.2);
    color: #10b981;
    border: 0.0625rem solid rgba(16, 185, 129, 0.3);
  }

  .status-draft {
    background: rgba(156, 163, 175, 0.2);
    color: #9ca3af;
    border: 0.0625rem solid rgba(156, 163, 175, 0.3);
  }

  .status-private {
    background: rgba(239, 68, 68, 0.2);
    color: #ef4444;
    border: 0.0625rem solid rgba(239, 68, 68, 0.3);
  }

  .status-scheduled {
    background: rgba(245, 158, 11, 0.2);
    color: #f59e0b;
    border: 0.0625rem solid rgba(245, 158, 11, 0.3);
  }

  .date-cell {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
  }

  .date-main {
    color: #d1d5db;
    font-size: 0.875rem;
  }

  .read-time {
    color: #9ca3af;
    font-size: 0.75rem;
  }

  .actions-cell {
    display: flex;
    gap: 0.5rem;
  }

  .action-btn {
    width: 2rem;
    height: 2rem;
    background: rgba(75, 85, 99, 0.3);
    border: 0.0625rem solid rgba(75, 85, 99, 0.5);
    border-radius: 0.375rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .edit-btn:hover {
    background: rgba(139, 92, 246, 0.2);
    border-color: rgba(139, 92, 246, 0.5);
  }

  .duplicate-btn:hover {
    background: rgba(6, 182, 212, 0.2);
    border-color: rgba(6, 182, 212, 0.5);
  }

  .delete-btn:hover {
    background: rgba(239, 68, 68, 0.2);
    border-color: rgba(239, 68, 68, 0.5);
  }

  .action-btn ion-icon {
    font-size: 0.875rem;
    color: #d1d5db;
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
</style>