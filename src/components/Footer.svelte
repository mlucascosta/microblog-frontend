<footer class="site-footer">
  <!-- Footer Background -->
  <div class="footer-bg">
    <div class="footer-gradient-1"></div>
    <div class="footer-gradient-2"></div>
  </div>

  <div class="footer-container">
    <!-- Footer Main Content -->
    <div class="footer-main">
      <!-- Brand Section -->
      <div class="footer-brand">
        <div class="brand-logo">
          <div class="logo-icon">
            <ion-icon name="diamond-outline"></ion-icon>
          </div>
          <div class="logo-text">
            <span class="logo-title">O Reduto</span>
            <span class="logo-subtitle">Digital</span>
          </div>
        </div>
        
        <p class="brand-description">
          Um espaço digital onde reflexões encontram design, e ideias ganham vida 
          através da arte e tecnologia. Exploramos as fronteiras entre o real e o virtual.
        </p>
        
        <div class="social-links">
          <a href="#" class="social-link" title="Twitter">
            <ion-icon name="logo-twitter"></ion-icon>
          </a>
          <a href="#" class="social-link" title="Instagram">
            <ion-icon name="logo-instagram"></ion-icon>
          </a>
          <a href="#" class="social-link" title="LinkedIn">
            <ion-icon name="logo-linkedin"></ion-icon>
          </a>
          <a href="#" class="social-link" title="GitHub">
            <ion-icon name="logo-github"></ion-icon>
          </a>
        </div>
      </div>

      <!-- Navigation Links -->
      <div class="footer-nav">
        <div class="nav-section">
          <h4 class="nav-title">Navegação</h4>
          <ul class="nav-links">
            <li>
              <button class="nav-link" on:click={() => import('../lib/stores').then(({ currentPage }) => currentPage.set('home'))}>
                Início
              </button>
            </li>
            <li>
              <button class="nav-link" on:click={() => import('../lib/stores').then(({ currentPage }) => currentPage.set('about'))}>
                Sobre
              </button>
            </li>
            <li>
              <button class="nav-link" on:click={() => import('../lib/stores').then(({ currentPage }) => currentPage.set('search'))}>
                Buscar
              </button>
            </li>
            <li>
              <button class="nav-link" on:click={() => import('../lib/stores').then(({ currentPage }) => currentPage.set('contact'))}>
                Contato
              </button>
            </li>
          </ul>
        </div>

        <div class="nav-section">
          <h4 class="nav-title">Categorias</h4>
          <ul class="nav-links">
            <li><a href="#" class="nav-link">Tecnologia</a></li>
            <li><a href="#" class="nav-link">Design</a></li>
            <li><a href="#" class="nav-link">Arte</a></li>
            <li><a href="#" class="nav-link">Reflexões</a></li>
          </ul>
        </div>

        <div class="nav-section">
          <h4 class="nav-title">Recursos</h4>
          <ul class="nav-links">
            <li><a href="#" class="nav-link">Newsletter</a></li>
            <li><a href="#" class="nav-link">RSS Feed</a></li>
            <li><a href="#" class="nav-link">Arquivo</a></li>
            <li><a href="#" class="nav-link">Tags</a></li>
          </ul>
        </div>
      </div>

      <!-- Newsletter Signup -->
      <div class="footer-newsletter">
        <h4 class="newsletter-title">Newsletter</h4>
        <p class="newsletter-description">
          Receba nossas reflexões semanais diretamente no seu email.
        </p>
        
        <form class="newsletter-form">
          <div class="newsletter-input-group">
            <input 
              type="email" 
              placeholder="Seu email"
              class="newsletter-input"
              required
            />
            <button type="submit" class="newsletter-button">
              <ion-icon name="send-outline"></ion-icon>
            </button>
          </div>
        </form>
        
        <p class="newsletter-note">
          Sem spam. Apenas conteúdo de qualidade.
        </p>
      </div>
    </div>

    <!-- Footer Bottom -->
    <div class="footer-bottom">
      <div class="footer-info">
        <p class="copyright">
          © 2025 O Reduto Digital. Todos os direitos reservados.
        </p>
        <p class="tagline">
          Feito com <ion-icon name="heart" class="heart-icon"></ion-icon> e muito café
        </p>
      </div>
      
      <div class="footer-links">
        <a href="#" class="footer-link">Privacidade</a>
        <a href="#" class="footer-link">Termos</a>
        <a href="#" class="footer-link">Cookies</a>
      </div>
    </div>
  </div>
</footer>

<style>
  .site-footer {
    position: relative;
    background: rgba(15, 15, 20, 0.95);
    backdrop-filter: blur(1rem);
    border-top: 1px solid rgba(139, 92, 246, 0.2);
    margin-top: 4rem;
    overflow: hidden;
  }

  :root.light-theme .site-footer {
    background: rgba(248, 250, 252, 0.95);
    border-top: 1px solid rgba(0, 0, 0, 0.08);
  }

  /* Footer Background */
  .footer-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .footer-gradient-1,
  .footer-gradient-2 {
    position: absolute;
    border-radius: 50%;
    filter: blur(4rem);
    opacity: 0.3;
  }

  .footer-gradient-1 {
    top: -10rem;
    left: -10rem;
    width: 25rem;
    height: 25rem;
    background: radial-gradient(circle, #8B5CF6 0%, transparent 70%);
  }

  .footer-gradient-2 {
    bottom: -10rem;
    right: -10rem;
    width: 30rem;
    height: 30rem;
    background: radial-gradient(circle, #EC4899 0%, transparent 70%);
  }

  :root.light-theme .footer-gradient-1 {
    background: radial-gradient(circle, rgba(0, 122, 255, 0.1) 0%, transparent 70%);
  }

  :root.light-theme .footer-gradient-2 {
    background: radial-gradient(circle, rgba(255, 45, 146, 0.1) 0%, transparent 70%);
  }

  /* Footer Container */
  .footer-container {
    max-width: 75rem;
    margin: 0 auto;
    padding: 4rem 1.5rem 2rem;
    position: relative;
    z-index: 2;
  }

  .footer-main {
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;
    margin-bottom: 3rem;
  }

  @media (min-width: 48rem) {
    .footer-main {
      grid-template-columns: 1fr 1fr;
    }
  }

  @media (min-width: 64rem) {
    .footer-main {
      grid-template-columns: 2fr 1fr 1fr;
    }
  }

  /* Brand Section */
  .footer-brand {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .brand-logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .logo-icon {
    width: 3rem;
    height: 3rem;
    background: linear-gradient(135deg, #8B5CF6, #EC4899);
    border-radius: 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0.5rem 1.5rem rgba(139, 92, 246, 0.3);
  }

  :root.light-theme .logo-icon {
    background: linear-gradient(135deg, #007AFF, #5856D6);
    box-shadow: 0 0.5rem 1.5rem rgba(0, 122, 255, 0.2);
  }

  .logo-icon ion-icon {
    font-size: 1.5rem;
    color: white;
  }

  .logo-text {
    display: flex;
    flex-direction: column;
  }

  .logo-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #d1d5db;
    font-family: 'Source Serif Pro', serif;
    line-height: 1;
  }

  :root.light-theme .logo-title {
    color: #1D1D1F;
  }

  .logo-subtitle {
    font-size: 0.875rem;
    color: #9ca3af;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  :root.light-theme .logo-subtitle {
    color: #8E8E93;
  }

  .brand-description {
    color: #9ca3af;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.6;
    margin: 0;
    max-width: 24rem;
  }

  :root.light-theme .brand-description {
    color: #6E6E73;
  }

  .social-links {
    display: flex;
    gap: 1rem;
  }

  .social-link {
    width: 2.5rem;
    height: 2.5rem;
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
    transform: translateY(-0.125rem);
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
    font-size: 1.125rem;
  }

  /* Navigation */
  .footer-nav {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  @media (min-width: 48rem) {
    .footer-nav {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (min-width: 64rem) {
    .footer-nav {
      grid-template-columns: 1fr;
      gap: 3rem;
    }
  }

  .nav-section {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .nav-title {
    font-size: 1rem;
    font-weight: 600;
    color: #d1d5db;
    margin: 0;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .nav-title {
    color: #1D1D1F;
  }

  .nav-links {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .nav-link {
    color: #9ca3af;
    text-decoration: none;
    font-size: 0.875rem;
    transition: color 0.3s ease;
    background: none;
    border: none;
    cursor: pointer;
    text-align: left;
    padding: 0;
  }

  .nav-link:hover {
    color: #8B5CF6;
  }

  :root.light-theme .nav-link {
    color: #6E6E73;
  }

  :root.light-theme .nav-link:hover {
    color: #007AFF;
  }

  /* Newsletter */
  .footer-newsletter {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .newsletter-title {
    font-size: 1rem;
    font-weight: 600;
    color: #d1d5db;
    margin: 0;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .newsletter-title {
    color: #1D1D1F;
  }

  .newsletter-description {
    color: #9ca3af;
    font-size: 0.875rem;
    line-height: 1.5;
    margin: 0;
  }

  :root.light-theme .newsletter-description {
    color: #6E6E73;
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
    border-radius: 0.5rem;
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
    color: #d1d5db;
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
    background: linear-gradient(45deg, #007AFF, #5856D6);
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

  /* Footer Bottom */
  .footer-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 2rem;
    border-top: 1px solid rgba(75, 85, 99, 0.3);
    gap: 2rem;
  }

  @media (max-width: 48rem) {
    .footer-bottom {
      flex-direction: column;
      text-align: center;
    }
  }

  :root.light-theme .footer-bottom {
    border-top: 1px solid rgba(0, 0, 0, 0.08);
  }

  .footer-info {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .copyright {
    font-size: 0.875rem;
    color: #9ca3af;
    margin: 0;
  }

  :root.light-theme .copyright {
    color: #6E6E73;
  }

  .tagline {
    font-size: 0.875rem;
    color: #9ca3af;
    margin: 0;
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }

  :root.light-theme .tagline {
    color: #6E6E73;
  }

  .heart-icon {
    font-size: 0.875rem;
    color: #EC4899;
  }

  :root.light-theme .heart-icon {
    color: #FF2D92;
  }

  .footer-links {
    display: flex;
    gap: 1.5rem;
  }

  .footer-link {
    color: #9ca3af;
    text-decoration: none;
    font-size: 0.875rem;
    transition: color 0.3s ease;
  }

  .footer-link:hover {
    color: #8B5CF6;
  }

  :root.light-theme .footer-link {
    color: #6E6E73;
  }

  :root.light-theme .footer-link:hover {
    color: #007AFF;
  }
</style>