<section class="contact-page">
  <!-- Hero Section -->
  <div class="contact-hero">
    <div class="hero-background">
      <div class="hero-gradient-1"></div>
      <div class="hero-gradient-2"></div>
    </div>
    
    <div class="hero-content">
      <div class="hero-icon">
        <ion-icon name="chatbubble-ellipses-outline"></ion-icon>
      </div>
      <h1 class="hero-title">Vamos Conversar</h1>
      <p class="hero-subtitle">
        Conecte-se conosco e faça parte da conversa<br>
        sobre o futuro digital
      </p>
    </div>
  </div>

  <!-- Main Content -->
  <div class="contact-content">
    <!-- Contact Form -->
    <div class="form-section">
      <div class="form-header">
        <div class="form-icon">
          <ion-icon name="mail-outline"></ion-icon>
        </div>
        <h2 class="form-title">Envie uma Mensagem</h2>
        <p class="form-description">
          Compartilhe suas ideias, sugestões ou apenas diga olá. 
          Adoramos ouvir de nossa comunidade.
        </p>
      </div>
      
      <form class="contact-form">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Nome</label>
            <input 
              type="text" 
              class="form-input"
              placeholder="Seu nome completo"
              required
            />
          </div>
          
          <div class="form-group">
            <label class="form-label">Email</label>
            <input 
              type="email" 
              class="form-input"
              placeholder="seu@email.com"
              required
            />
          </div>
        </div>
        
        <div class="form-group">
          <label class="form-label">Assunto</label>
          <select class="form-select" required>
            <option value="">Selecione um assunto</option>
            <option value="feedback">Feedback</option>
            <option value="collaboration">Colaboração</option>
            <option value="question">Pergunta</option>
            <option value="other">Outro</option>
          </select>
        </div>
        
        <div class="form-group">
          <label class="form-label">Mensagem</label>
          <textarea 
            rows="6"
            class="form-textarea"
            placeholder="Conte-nos o que está pensando..."
            required
          ></textarea>
        </div>
        
        <button type="submit" class="form-submit">
          <ion-icon name="send-outline"></ion-icon>
          <span>Enviar Mensagem</span>
        </button>
      </form>
    </div>

    <!-- Contact Info -->
    <div class="info-section">
      <!-- Contact Methods -->
      <div class="contact-methods">
        <h3 class="methods-title">Outras Formas de Contato</h3>
        
        <div class="method-card">
          <div class="method-icon icon-email">
            <ion-icon name="mail-outline"></ion-icon>
          </div>
          <div class="method-content">
            <h4 class="method-title">Email Direto</h4>
            <p class="method-description">Para conversas mais profundas</p>
            <a href="mailto:contato@oreduto.com" class="method-link">
              contato@oreduto.com
            </a>
          </div>
        </div>

        <div class="method-card">
          <div class="method-icon icon-social">
            <ion-icon name="logo-twitter"></ion-icon>
          </div>
          <div class="method-content">
            <h4 class="method-title">Redes Sociais</h4>
            <p class="method-description">Acompanhe nossas reflexões diárias</p>
            <div class="social-links">
              <a href="#" class="social-link">
                <ion-icon name="logo-twitter"></ion-icon>
              </a>
              <a href="#" class="social-link">
                <ion-icon name="logo-instagram"></ion-icon>
              </a>
              <a href="#" class="social-link">
                <ion-icon name="logo-linkedin"></ion-icon>
              </a>
            </div>
          </div>
        </div>

        <div class="method-card">
          <div class="method-icon icon-community">
            <ion-icon name="people-outline"></ion-icon>
          </div>
          <div class="method-content">
            <h4 class="method-title">Comunidade</h4>
            <p class="method-description">Junte-se às discussões</p>
            <a href="#" class="method-link">
              Discord Community
            </a>
          </div>
        </div>
      </div>

      <!-- FAQ Section -->
      <div class="faq-section">
        <h3 class="faq-title">Perguntas Frequentes</h3>
        
        <div class="faq-list">
          <div class="faq-item">
            <button class="faq-question">
              <span>Como posso contribuir com conteúdo?</span>
              <ion-icon name="chevron-down-outline" class="faq-icon"></ion-icon>
            </button>
            <div class="faq-answer">
              <p>Adoramos receber contribuições! Entre em contato conosco com sua proposta de artigo ou ideia.</p>
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question">
              <span>Vocês fazem parcerias?</span>
              <ion-icon name="chevron-down-outline" class="faq-icon"></ion-icon>
            </button>
            <div class="faq-answer">
              <p>Sim! Estamos sempre abertos a colaborações interessantes que agreguem valor à nossa comunidade.</p>
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question">
              <span>Como funciona a newsletter?</span>
              <ion-icon name="chevron-down-outline" class="faq-icon"></ion-icon>
            </button>
            <div class="faq-answer">
              <p>Nossa newsletter é enviada semanalmente com os melhores insights e reflexões sobre tecnologia e design.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Newsletter Signup -->
      <div class="newsletter-section">
        <div class="newsletter-content">
          <div class="newsletter-icon">
            <ion-icon name="newspaper-outline"></ion-icon>
          </div>
          <h3 class="newsletter-title">Newsletter Semanal</h3>
          <p class="newsletter-description">
            Receba nossas reflexões mais profundas e insights exclusivos 
            diretamente no seu email.
          </p>
          <form class="newsletter-form">
            <div class="newsletter-input-group">
              <input 
                type="email" 
                placeholder="Seu melhor email"
                class="newsletter-input"
                required
              />
              <button type="submit" class="newsletter-button">
                <ion-icon name="arrow-forward-outline"></ion-icon>
              </button>
            </div>
            <p class="newsletter-note">
              Sem spam. Apenas conteúdo de qualidade, uma vez por semana.
            </p>
          </form>
        </div>
      </div>
    </div>
  </div>

  <!-- Response Time -->
  <div class="response-section">
    <div class="response-content">
      <div class="response-icon">
        <ion-icon name="time-outline"></ion-icon>
      </div>
      <h3 class="response-title">Tempo de Resposta</h3>
      <p class="response-description">
        Normalmente respondemos em até 24 horas durante dias úteis. 
        Para questões urgentes, use nosso email direto.
      </p>
    </div>
  </div>
</section>

<style>
  .contact-page {
    min-height: 100vh;
  }

  :root.light-theme .contact-page {
    background: linear-gradient(135deg, #FFFFFF 0%, #FAFAFA 50%, #F5F5F7 100%);
  }

  /* Hero Section */
  .contact-hero {
    position: relative;
    min-height: 50vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    margin-bottom: 4rem;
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
    top: -8rem;
    left: -8rem;
    width: 25rem;
    height: 25rem;
    background: radial-gradient(circle, #8B5CF6 0%, transparent 70%);
    animation: float-slow 8s ease-in-out infinite;
  }

  :root.light-theme .hero-gradient-1 {
    background: radial-gradient(circle, rgba(0, 122, 255, 0.15) 0%, transparent 70%);
  }

  .hero-gradient-2 {
    bottom: -8rem;
    right: -8rem;
    width: 30rem;
    height: 30rem;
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

  :root.light-theme .hero-title {
    background: linear-gradient(45deg, #007AFF, #5856D6, #AF52DE);
    background-size: 200% 200%;
    animation: gradient-shift 3s ease infinite;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-subtitle {
    font-size: clamp(1.125rem, 3vw, 1.25rem);
    color: #d1d5db;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.6;
    margin: 0;
  }

  :root.light-theme .hero-subtitle {
    color: #424245;
  }

  /* Main Content */
  .contact-content {
    max-width: 75rem;
    margin: 0 auto;
    padding: 0 1.5rem;
    display: grid;
    grid-template-columns: 1fr;
    gap: 4rem;
    margin-bottom: 4rem;
  }

  @media (min-width: 64rem) {
    .contact-content {
      grid-template-columns: 1fr 1fr;
    }
  }

  /* Form Section */
  .form-section {
    background: rgba(26, 26, 35, 0.5);
    backdrop-filter: blur(0.5rem);
    border: 1px solid rgba(75, 85, 99, 0.5);
    border-radius: 2rem;
    padding: 2.5rem;
    transition: all 0.3s ease;
  }

  .form-section:hover {
    border-color: rgba(139, 92, 246, 0.3);
  }

  :root.light-theme .form-section {
    background: rgba(255, 255, 255, 0.8);
    border: 1px solid rgba(0, 0, 0, 0.06);
  }

  :root.light-theme .form-section:hover {
    border-color: rgba(0, 122, 255, 0.2);
  }

  .form-header {
    text-align: center;
    margin-bottom: 2rem;
  }

  .form-icon {
    width: 3rem;
    height: 3rem;
    background: linear-gradient(135deg, #8B5CF6, #EC4899);
    border-radius: 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
    box-shadow: 0 0.5rem 1.5rem rgba(139, 92, 246, 0.3);
  }

  :root.light-theme .form-icon {
    background: linear-gradient(135deg, #007AFF, #5856D6);
    box-shadow: 0 0.5rem 1.5rem rgba(0, 122, 255, 0.2);
  }

  .form-icon ion-icon {
    font-size: 1.5rem;
    color: white;
  }

  .form-title {
    font-size: 1.75rem;
    font-weight: 700;
    color: white;
    margin: 0 0 0.75rem 0;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .form-title {
    color: #1D1D1F;
  }

  .form-description {
    color: #9ca3af;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.6;
    margin: 0;
  }

  :root.light-theme .form-description {
    color: #6E6E73;
  }

  .contact-form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .form-row {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  @media (min-width: 48rem) {
    .form-row {
      grid-template-columns: 1fr 1fr;
    }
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

  :root.light-theme .form-label {
    color: #1D1D1F;
  }

  .form-input,
  .form-select,
  .form-textarea {
    width: 100%;
    padding: 0.875rem 1rem;
    background: rgba(45, 45, 58, 0.5);
    border: 1px solid rgba(75, 85, 99, 0.5);
    border-radius: 0.75rem;
    color: white;
    font-size: 1rem;
    transition: all 0.3s ease;
    font-family: inherit;
  }

  :root.light-theme .form-input,
  :root.light-theme .form-select,
  :root.light-theme .form-textarea {
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid rgba(0, 0, 0, 0.08);
    color: #1D1D1F;
  }

  .form-input::placeholder,
  .form-textarea::placeholder {
    color: #9ca3af;
  }

  :root.light-theme .form-input::placeholder,
  :root.light-theme .form-textarea::placeholder {
    color: #8E8E93;
  }

  .form-input:focus,
  .form-select:focus,
  .form-textarea:focus {
    outline: none;
    border-color: #8B5CF6;
    box-shadow: 0 0 0 0.125rem rgba(139, 92, 246, 0.2);
    background: rgba(45, 45, 58, 0.8);
  }

  :root.light-theme .form-input:focus,
  :root.light-theme .form-select:focus,
  :root.light-theme .form-textarea:focus {
    border-color: #007AFF;
    box-shadow: 0 0 0 0.125rem rgba(0, 122, 255, 0.2);
    background: rgba(255, 255, 255, 1);
  }

  .form-textarea {
    resize: vertical;
    min-height: 8rem;
    line-height: 1.6;
  }

  .form-select {
    cursor: pointer;
  }

  .form-submit {
    display: flex;
    align-items: center;
    justify-content: center;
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
    box-shadow: 0 0.5rem 1.5rem rgba(139, 92, 246, 0.3);
  }

  :root.light-theme .form-submit {
    background: #1D1D1F;
    box-shadow: 0 0.5rem 1.5rem rgba(29, 29, 31, 0.2);
  }

  .form-submit:hover {
    transform: translateY(-0.125rem);
    box-shadow: 0 0.75rem 2rem rgba(139, 92, 246, 0.5);
  }

  :root.light-theme .form-submit:hover {
    background: #2D2D2F;
    box-shadow: 0 0.75rem 2rem rgba(29, 29, 31, 0.3);
  }

  .form-submit ion-icon {
    font-size: 1.125rem;
  }

  /* Info Section */
  .info-section {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  /* Contact Methods */
  .methods-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: white;
    margin: 0 0 1.5rem 0;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .methods-title {
    color: #1D1D1F;
  }

  .method-card {
    display: flex;
    gap: 1rem;
    padding: 1.5rem;
    background: rgba(26, 26, 35, 0.3);
    border: 1px solid rgba(75, 85, 99, 0.3);
    border-radius: 1rem;
    transition: all 0.3s ease;
    margin-bottom: 1rem;
  }

  .method-card:hover {
    border-color: rgba(139, 92, 246, 0.5);
    transform: translateX(0.25rem);
  }

  :root.light-theme .method-card {
    background: rgba(255, 255, 255, 0.6);
    border: 1px solid rgba(0, 0, 0, 0.06);
  }

  :root.light-theme .method-card:hover {
    border-color: rgba(0, 122, 255, 0.3);
  }

  .method-icon {
    width: 3rem;
    height: 3rem;
    border-radius: 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: transform 0.3s ease;
  }

  .method-card:hover .method-icon {
    transform: scale(1.1);
  }

  .icon-email {
    background: linear-gradient(135deg, #8B5CF6, #EC4899);
  }

  :root.light-theme .icon-email {
    background: linear-gradient(135deg, #007AFF, #5856D6);
  }

  .icon-social {
    background: linear-gradient(135deg, #EC4899, #06B6D4);
  }

  :root.light-theme .icon-social {
    background: linear-gradient(135deg, #FF2D92, #32ADE6);
  }

  .icon-community {
    background: linear-gradient(135deg, #06B6D4, #10B981);
  }

  :root.light-theme .icon-community {
    background: linear-gradient(135deg, #32ADE6, #30D158);
  }

  .method-icon ion-icon {
    font-size: 1.25rem;
    color: white;
  }

  .method-content {
    flex: 1;
  }

  .method-title {
    font-size: 1.125rem;
    font-weight: 600;
    color: white;
    margin: 0 0 0.25rem 0;
  }

  :root.light-theme .method-title {
    color: #1D1D1F;
  }

  .method-description {
    color: #9ca3af;
    font-size: 0.875rem;
    margin: 0 0 0.75rem 0;
  }

  :root.light-theme .method-description {
    color: #6E6E73;
  }

  .method-link {
    color: #8B5CF6;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s ease;
  }

  .method-link:hover {
    color: #EC4899;
  }

  :root.light-theme .method-link {
    color: #007AFF;
  }

  :root.light-theme .method-link:hover {
    color: #5856D6;
  }

  .social-links {
    display: flex;
    gap: 0.5rem;
  }

  .social-link {
    width: 2rem;
    height: 2rem;
    background: rgba(139, 92, 246, 0.2);
    border: 1px solid rgba(139, 92, 246, 0.3);
    border-radius: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #d1d5db;
    text-decoration: none;
    transition: all 0.3s ease;
  }

  .social-link:hover {
    background: rgba(139, 92, 246, 0.4);
    color: white;
    transform: scale(1.1);
  }

  :root.light-theme .social-link {
    background: rgba(0, 122, 255, 0.1);
    border: 1px solid rgba(0, 122, 255, 0.2);
    color: #007AFF;
  }

  :root.light-theme .social-link:hover {
    background: rgba(0, 122, 255, 0.2);
    color: #1D1D1F;
  }

  .social-link ion-icon {
    font-size: 0.875rem;
  }

  /* FAQ Section */
  .faq-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: white;
    margin: 0 0 1.5rem 0;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .faq-title {
    color: #1D1D1F;
  }

  .faq-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .faq-item {
    background: rgba(26, 26, 35, 0.3);
    border: 1px solid rgba(75, 85, 99, 0.3);
    border-radius: 0.75rem;
    overflow: hidden;
    transition: all 0.3s ease;
  }

  .faq-item:hover {
    border-color: rgba(139, 92, 246, 0.5);
  }

  :root.light-theme .faq-item {
    background: rgba(255, 255, 255, 0.6);
    border: 1px solid rgba(0, 0, 0, 0.06);
  }

  :root.light-theme .faq-item:hover {
    border-color: rgba(0, 122, 255, 0.3);
  }

  .faq-question {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 1.25rem;
    background: none;
    border: none;
    color: white;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    text-align: left;
  }

  .faq-question:hover {
    background: rgba(139, 92, 246, 0.1);
  }

  :root.light-theme .faq-question {
    color: #1D1D1F;
  }

  :root.light-theme .faq-question:hover {
    background: rgba(0, 122, 255, 0.05);
  }

  .faq-icon {
    font-size: 1rem;
    color: #9ca3af;
    transition: transform 0.3s ease;
  }

  :root.light-theme .faq-icon {
    color: #8E8E93;
  }

  .faq-answer {
    padding: 0 1.25rem 1rem;
    color: #d1d5db;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.6;
  }

  :root.light-theme .faq-answer {
    color: #424245;
  }

  .faq-answer p {
    margin: 0;
  }

  /* Newsletter Section */
  .newsletter-section {
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(236, 72, 153, 0.1));
    border: 1px solid rgba(139, 92, 246, 0.2);
    border-radius: 1.5rem;
    padding: 2rem;
    backdrop-filter: blur(0.5rem);
  }

  :root.light-theme .newsletter-section {
    background: linear-gradient(135deg, rgba(0, 122, 255, 0.05), rgba(88, 86, 214, 0.05));
    border: 1px solid rgba(0, 122, 255, 0.1);
  }

  .newsletter-content {
    text-align: center;
  }

  .newsletter-icon {
    width: 3rem;
    height: 3rem;
    background: linear-gradient(135deg, #8B5CF6, #EC4899);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
    animation: pulse-glow 2s ease-in-out infinite;
  }

  :root.light-theme .newsletter-icon {
    background: linear-gradient(135deg, #007AFF, #5856D6);
  }

  .newsletter-icon ion-icon {
    font-size: 1.5rem;
    color: white;
  }

  .newsletter-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: white;
    margin: 0 0 0.5rem 0;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .newsletter-title {
    color: #1D1D1F;
  }

  .newsletter-description {
    color: #d1d5db;
    margin: 0 0 1.5rem 0;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.6;
  }

  :root.light-theme .newsletter-description {
    color: #424245;
  }

  .newsletter-form {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .newsletter-input-group {
    display: flex;
    background: rgba(45, 45, 58, 0.5);
    border: 1px solid rgba(75, 85, 99, 0.5);
    border-radius: 0.75rem;
    overflow: hidden;
    transition: all 0.3s ease;
  }

  .newsletter-input-group:focus-within {
    border-color: #8B5CF6;
    box-shadow: 0 0 0 0.125rem rgba(139, 92, 246, 0.2);
  }

  :root.light-theme .newsletter-input-group {
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid rgba(0, 0, 0, 0.08);
  }

  :root.light-theme .newsletter-input-group:focus-within {
    border-color: #007AFF;
    box-shadow: 0 0 0 0.125rem rgba(0, 122, 255, 0.2);
  }

  .newsletter-input {
    flex: 1;
    padding: 0.75rem 1rem;
    background: transparent;
    border: none;
    color: white;
    font-size: 0.875rem;
  }

  :root.light-theme .newsletter-input {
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
  }

  .newsletter-button {
    padding: 0.75rem 1rem;
    background: linear-gradient(45deg, #8B5CF6, #EC4899);
    border: none;
    color: white;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .newsletter-button:hover {
    background: linear-gradient(45deg, #7C3AED, #DB2777);
  }

  :root.light-theme .newsletter-button {
    background: #1D1D1F;
  }

  :root.light-theme .newsletter-button:hover {
    background: #2D2D2F;
  }

  .newsletter-button ion-icon {
    font-size: 1rem;
  }

  .newsletter-note {
    font-size: 0.75rem;
    color: #9ca3af;
    margin: 0;
  }

  :root.light-theme .newsletter-note {
    color: #8E8E93;
  }

  /* Response Section */
  .response-section {
    max-width: 48rem;
    margin: 0 auto 4rem;
    padding: 0 1.5rem;
  }

  .response-content {
    text-align: center;
    background: rgba(26, 26, 35, 0.3);
    border: 1px solid rgba(75, 85, 99, 0.3);
    border-radius: 1.5rem;
    padding: 2rem;
  }

  :root.light-theme .response-content {
    background: rgba(255, 255, 255, 0.6);
    border: 1px solid rgba(0, 0, 0, 0.06);
  }

  .response-icon {
    width: 3rem;
    height: 3rem;
    background: linear-gradient(135deg, #06B6D4, #10B981);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
  }

  :root.light-theme .response-icon {
    background: linear-gradient(135deg, #32ADE6, #30D158);
  }

  .response-icon ion-icon {
    font-size: 1.5rem;
    color: white;
  }

  .response-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: white;
    margin: 0 0 0.75rem 0;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .response-title {
    color: #1D1D1F;
  }

  .response-description {
    color: #d1d5db;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.6;
    margin: 0;
  }

  :root.light-theme .response-description {
    color: #424245;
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