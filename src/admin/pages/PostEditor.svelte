<script lang="ts">
  import { posts, selectedAdminPost, adminCurrentPage } from '../../lib/stores';
  import type { Post } from '../../lib/types';

  let isEditing = false;
  let formData = {
    title: '',
    content: '',
    excerpt: '',
    author: 'Admin',
    category: 'Tecnologia',
    tags: '',
    readTime: 5,
    featured: false,
    status: 'draft' as const,
    scheduledDate: ''
  };

  // Initialize form when editing
  $: if ($selectedAdminPost) {
    isEditing = true;
    formData = {
      title: $selectedAdminPost.title,
      content: $selectedAdminPost.content,
      excerpt: $selectedAdminPost.excerpt,
      author: $selectedAdminPost.author,
      category: $selectedAdminPost.category,
      tags: $selectedAdminPost.tags.join(', '),
      readTime: $selectedAdminPost.readTime,
      featured: $selectedAdminPost.featured || false,
      status: $selectedAdminPost.status,
      scheduledDate: $selectedAdminPost.scheduledDate || ''
    };
  } else {
    isEditing = false;
    resetForm();
  }

  function resetForm() {
    formData = {
      title: '',
      content: '',
      excerpt: '',
      author: 'Admin',
      category: 'Tecnologia',
      tags: '',
      readTime: 5,
      featured: false,
      status: 'draft',
      scheduledDate: ''
    };
  }

  function savePost(status: 'draft' | 'published' | 'private' | 'scheduled') {
    if (!formData.title.trim() || !formData.content.trim()) {
      alert('Título e conteúdo são obrigatórios!');
      return;
    }

    if (status === 'scheduled' && !formData.scheduledDate) {
      alert('Data de agendamento é obrigatória para posts agendados!');
      return;
    }

    const now = new Date().toISOString();
    const postData: Post = {
      id: isEditing ? $selectedAdminPost!.id : Date.now().toString(),
      title: formData.title.trim(),
      content: formData.content.trim(),
      excerpt: formData.excerpt.trim() || formData.content.substring(0, 150) + '...',
      author: formData.author,
      date: isEditing ? $selectedAdminPost!.date : new Date().toISOString().split('T')[0],
      createdAt: isEditing ? $selectedAdminPost!.createdAt : now,
      updatedAt: now,
      category: formData.category,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      readTime: formData.readTime,
      featured: formData.featured,
      status: status,
      scheduledDate: status === 'scheduled' ? formData.scheduledDate : undefined,
      views: isEditing ? $selectedAdminPost!.views : 0,
      likes: isEditing ? $selectedAdminPost!.likes : 0
    };

    if (isEditing) {
      posts.update(allPosts => 
        allPosts.map(post => 
          post.id === $selectedAdminPost!.id ? postData : post
        )
      );
    } else {
      posts.update(allPosts => [...allPosts, postData]);
    }

    selectedAdminPost.set(null);
    adminCurrentPage.set('posts');
  }

  function cancelEdit() {
    selectedAdminPost.set(null);
    adminCurrentPage.set('posts');
  }

  function previewPost() {
    // In a real app, this would open a preview modal or new tab
    alert('Funcionalidade de preview será implementada em breve!');
  }

  // Auto-calculate read time based on content
  $: {
    const wordCount = formData.content.split(/\s+/).filter(word => word.length > 0).length;
    formData.readTime = Math.max(1, Math.ceil(wordCount / 200)); // 200 words per minute
  }

  // Auto-generate excerpt if empty
  $: if (!formData.excerpt && formData.content) {
    const plainText = formData.content.replace(/<[^>]*>/g, '');
    if (plainText.length > 150) {
      formData.excerpt = plainText.substring(0, 150) + '...';
    }
  }
</script>

<div class="post-editor">
  <!-- Header -->
  <div class="editor-header">
    <div class="header-title">
      <h1>{isEditing ? 'Editar Post' : 'Novo Post'}</h1>
      <p>{isEditing ? 'Editando post existente' : 'Criar um novo artigo'}</p>
    </div>

    <div class="header-actions">
      <button class="btn-secondary" on:click={previewPost}>
        <ion-icon name="eye-outline"></ion-icon>
        Preview
      </button>
      
      <button class="btn-secondary" on:click={cancelEdit}>
        <ion-icon name="close-outline"></ion-icon>
        Cancelar
      </button>
    </div>
  </div>

  <!-- Editor Form -->
  <div class="editor-content">
    <div class="editor-main">
      <!-- Title -->
      <div class="form-group">
        <label class="form-label">Título do Post</label>
        <input
          type="text"
          class="form-input title-input"
          placeholder="Digite o título do seu post..."
          bind:value={formData.title}
        />
      </div>

      <!-- Content -->
      <div class="form-group">
        <label class="form-label">Conteúdo</label>
        <textarea
          class="form-textarea content-textarea"
          placeholder="Escreva o conteúdo do seu post aqui... Você pode usar HTML básico."
          bind:value={formData.content}
          rows="20"
        ></textarea>
        <div class="textarea-info">
          <span class="word-count">
            {formData.content.split(/\s+/).filter(word => word.length > 0).length} palavras
          </span>
          <span class="read-time">~{formData.readTime} min de leitura</span>
        </div>
      </div>

      <!-- Excerpt -->
      <div class="form-group">
        <label class="form-label">Resumo/Excerpt</label>
        <textarea
          class="form-textarea"
          placeholder="Breve descrição do post (será gerado automaticamente se deixado em branco)"
          bind:value={formData.excerpt}
          rows="3"
        ></textarea>
      </div>
    </div>

    <!-- Sidebar -->
    <div class="editor-sidebar">
      <!-- Publish Options -->
      <div class="sidebar-section">
        <h3 class="section-title">Publicação</h3>
        
        <div class="form-group">
          <label class="form-label">Status</label>
          <select class="form-select" bind:value={formData.status}>
            <option value="draft">Rascunho</option>
            <option value="published">Publicado</option>
            <option value="private">Privado</option>
            <option value="scheduled">Agendado</option>
          </select>
        </div>

        {#if formData.status === 'scheduled'}
          <div class="form-group">
            <label class="form-label">Data de Publicação</label>
            <input
              type="datetime-local"
              class="form-input"
              bind:value={formData.scheduledDate}
            />
          </div>
        {/if}

        <div class="form-group">
          <label class="checkbox-label">
            <input
              type="checkbox"
              class="form-checkbox"
              bind:checked={formData.featured}
            />
            <span class="checkbox-text">Post em destaque</span>
          </label>
        </div>

        <!-- Action Buttons -->
        <div class="publish-actions">
          <button 
            class="btn-primary full-width"
            on:click={() => savePost('published')}
          >
            <ion-icon name="checkmark-outline"></ion-icon>
            {isEditing ? 'Atualizar' : 'Publicar'}
          </button>
          
          <button 
            class="btn-draft full-width"
            on:click={() => savePost('draft')}
          >
            <ion-icon name="document-outline"></ion-icon>
            Salvar Rascunho
          </button>

          {#if formData.status === 'scheduled'}
            <button 
              class="btn-scheduled full-width"
              on:click={() => savePost('scheduled')}
            >
              <ion-icon name="time-outline"></ion-icon>
              Agendar Post
            </button>
          {/if}
        </div>
      </div>

      <!-- Post Details -->
      <div class="sidebar-section">
        <h3 class="section-title">Detalhes</h3>
        
        <div class="form-group">
          <label class="form-label">Autor</label>
          <input
            type="text"
            class="form-input"
            bind:value={formData.author}
          />
        </div>

        <div class="form-group">
          <label class="form-label">Categoria</label>
          <select class="form-select" bind:value={formData.category}>
            <option value="Tecnologia">Tecnologia</option>
            <option value="Design">Design</option>
            <option value="Arte">Arte</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">Tags</label>
          <input
            type="text"
            class="form-input"
            placeholder="tag1, tag2, tag3"
            bind:value={formData.tags}
          />
          <div class="form-help">Separe as tags com vírgulas</div>
        </div>

        <div class="form-group">
          <label class="form-label">Tempo de Leitura (min)</label>
          <input
            type="number"
            class="form-input"
            min="1"
            max="60"
            bind:value={formData.readTime}
          />
        </div>
      </div>

      <!-- SEO Section -->
      <div class="sidebar-section">
        <h3 class="section-title">SEO</h3>
        
        <div class="seo-preview">
          <div class="seo-title">{formData.title || 'Título do Post'}</div>
          <div class="seo-url">oreduto.com/posts/{formData.title.toLowerCase().replace(/\s+/g, '-')}</div>
          <div class="seo-description">{formData.excerpt || 'Descrição do post...'}</div>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  .post-editor {
    display: flex;
    flex-direction: column;
    gap: 2rem;
    max-width: none;
  }

  /* Header */
  .editor-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
  }

  @media (max-width: 48rem) {
    .editor-header {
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

  /* Editor Content */
  .editor-content {
    display: grid;
    grid-template-columns: 1fr 20rem;
    gap: 2rem;
  }

  @media (max-width: 64rem) {
    .editor-content {
      grid-template-columns: 1fr;
    }
  }

  /* Main Editor */
  .editor-main {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .form-label {
    font-size: 0.875rem;
    font-weight: 500;
    color: #d1d5db;
  }

  .form-input,
  .form-select,
  .form-textarea {
    padding: 0.75rem 1rem;
    background: rgba(45, 45, 58, 0.5);
    border: 0.0625rem solid rgba(75, 85, 99, 0.5);
    border-radius: 0.5rem;
    color: white;
    font-size: 1rem;
    transition: all 0.3s ease;
    font-family: inherit;
  }

  .form-input:focus,
  .form-select:focus,
  .form-textarea:focus {
    outline: none;
    border-color: #8B5CF6;
    box-shadow: 0 0 0 0.125rem rgba(139, 92, 246, 0.2);
    background: rgba(45, 45, 58, 0.8);
  }

  .title-input {
    font-size: 1.25rem;
    font-weight: 600;
    font-family: 'Source Serif Pro', serif;
  }

  .content-textarea {
    font-family: 'Source Serif Pro', serif;
    line-height: 1.6;
    resize: vertical;
  }

  .textarea-info {
    display: flex;
    justify-content: space-between;
    font-size: 0.75rem;
    color: #9ca3af;
  }

  .form-help {
    font-size: 0.75rem;
    color: #9ca3af;
  }

  /* Checkbox */
  .checkbox-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
  }

  .form-checkbox {
    width: 1rem;
    height: 1rem;
    accent-color: #8B5CF6;
  }

  .checkbox-text {
    font-size: 0.875rem;
    color: #d1d5db;
  }

  /* Sidebar */
  .editor-sidebar {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .sidebar-section {
    background: rgba(26, 26, 35, 0.5);
    border: 0.0625rem solid rgba(75, 85, 99, 0.5);
    border-radius: 1rem;
    padding: 1.5rem;
  }

  .section-title {
    font-size: 1rem;
    font-weight: 600;
    color: white;
    margin: 0 0 1rem 0;
    padding-bottom: 0.5rem;
    border-bottom: 0.0625rem solid rgba(75, 85, 99, 0.3);
  }

  /* Buttons */
  .btn-primary,
  .btn-secondary,
  .btn-draft,
  .btn-scheduled {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 0.5rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    white-space: nowrap;
  }

  .btn-primary {
    background: linear-gradient(45deg, #8B5CF6, #EC4899);
    color: white;
  }

  .btn-primary:hover {
    transform: translateY(-0.125rem);
    box-shadow: 0 0.5rem 1rem rgba(139, 92, 246, 0.3);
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

  .btn-draft {
    background: rgba(156, 163, 175, 0.2);
    border: 0.0625rem solid rgba(156, 163, 175, 0.3);
    color: #9ca3af;
  }

  .btn-draft:hover {
    background: rgba(156, 163, 175, 0.3);
  }

  .btn-scheduled {
    background: rgba(245, 158, 11, 0.2);
    border: 0.0625rem solid rgba(245, 158, 11, 0.3);
    color: #f59e0b;
  }

  .btn-scheduled:hover {
    background: rgba(245, 158, 11, 0.3);
  }

  .full-width {
    width: 100%;
  }

  .publish-actions {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-top: 1rem;
  }

  /* SEO Preview */
  .seo-preview {
    background: rgba(45, 45, 58, 0.3);
    border: 0.0625rem solid rgba(75, 85, 99, 0.3);
    border-radius: 0.5rem;
    padding: 1rem;
  }

  .seo-title {
    font-size: 1rem;
    font-weight: 500;
    color: #3b82f6;
    margin-bottom: 0.25rem;
  }

  .seo-url {
    font-size: 0.875rem;
    color: #10b981;
    margin-bottom: 0.5rem;
  }

  .seo-description {
    font-size: 0.875rem;
    color: #9ca3af;
    line-height: 1.4;
  }
</style>