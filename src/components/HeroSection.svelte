<script lang="ts">
  import { currentPage } from '../lib/stores';
</script>

<section class="hero-section">
  <!-- Background Effects -->
  <div class="hero-bg">
    <div class="bg-gradient-1"></div>
    <div class="bg-gradient-2"></div>
    <div class="bg-gradient-3"></div>
    <div class="floating-particles">
      <div class="particle particle-1"></div>
      <div class="particle particle-2"></div>
      <div class="particle particle-3"></div>
      <div class="particle particle-4"></div>
      <div class="particle particle-5"></div>
    </div>
  </div>

  <!-- Hero Content -->
  <div class="hero-container">
    <div class="hero-content">
      <!-- Hero Icon -->
      <div class="hero-icon">
        <ion-icon name="diamond-outline"></ion-icon>
      </div>

      <!-- Hero Text -->
      <h1 class="hero-title">
        O Reduto Digital
      </h1>
      
      <p class="hero-subtitle">
        Onde reflexões encontram design, e ideias ganham vida através da arte e tecnologia
      </p>

      <p class="hero-description">
        Exploramos as fronteiras entre o real e o virtual, questionando como a tecnologia 
        molda nossa percepção do mundo através de reflexões profundas e design excepcional.
      </p>

      <!-- Hero Actions -->
      <div class="hero-actions">
        <button class="btn-primary" on:click={() => currentPage.set('about')}>
          <ion-icon name="compass-outline"></ion-icon>
          <span>Descobrir Mais</span>
        </button>
        
        <button class="btn-secondary" on:click={() => currentPage.set('search')}>
          <ion-icon name="library-outline"></ion-icon>
          <span>Explorar Posts</span>
        </button>
      </div>

      <!-- Hero Stats -->
      <div class="hero-stats">
        <div class="stat-item">
          <div class="stat-number">50+</div>
          <div class="stat-label">Reflexões</div>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <div class="stat-number">3</div>
          <div class="stat-label">Categorias</div>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <div class="stat-number">∞</div>
          <div class="stat-label">Possibilidades</div>
        </div>
      </div>
    </div>

    <!-- Hero Visual -->
    <div class="hero-visual">
      <div class="visual-container">
        <div class="visual-main">
          <div class="visual-grid">
            <div class="grid-item item-1">
              <ion-icon name="code-outline"></ion-icon>
            </div>
            <div class="grid-item item-2">
              <ion-icon name="brush-outline"></ion-icon>
            </div>
            <div class="grid-item item-3">
              <ion-icon name="bulb-outline"></ion-icon>
            </div>
            <div class="grid-item item-4">
              <ion-icon name="rocket-outline"></ion-icon>
            </div>
          </div>
        </div>
        
        <!-- Floating Elements -->
        <div class="floating-elements">
          <div class="floating-element element-1">
            <ion-icon name="diamond-outline"></ion-icon>
          </div>
          <div class="floating-element element-2">
            <ion-icon name="flash-outline"></ion-icon>
          </div>
          <div class="floating-element element-3">
            <ion-icon name="star-outline"></ion-icon>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Scroll Indicator -->
  <div class="scroll-indicator">
    <div class="scroll-text">Explore</div>
    <div class="scroll-arrow">
      <ion-icon name="chevron-down-outline"></ion-icon>
    </div>
  </div>
</section>

<style>
  .hero-section {
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    padding: 6rem 0 4rem;
  }

  /* Background Effects */
  .hero-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .bg-gradient-1,
  .bg-gradient-2,
  .bg-gradient-3 {
    position: absolute;
    border-radius: 50%;
    filter: blur(4rem);
    opacity: 0.4;
  }

  .bg-gradient-1 {
    top: -15rem;
    left: -15rem;
    width: 40rem;
    height: 40rem;
    background: radial-gradient(circle, #8B5CF6 0%, transparent 70%);
    animation: float-slow 12s ease-in-out infinite;
  }

  .bg-gradient-2 {
    top: 20%;
    right: -20rem;
    width: 45rem;
    height: 45rem;
    background: radial-gradient(circle, #EC4899 0%, transparent 70%);
    animation: float-slow 15s ease-in-out infinite reverse;
  }

  .bg-gradient-3 {
    bottom: -15rem;
    left: 30%;
    width: 35rem;
    height: 35rem;
    background: radial-gradient(circle, #06B6D4 0%, transparent 70%);
    animation: float-slow 10s ease-in-out infinite;
    animation-delay: 3s;
  }

  :root.light-theme .bg-gradient-1 {
    background: radial-gradient(circle, rgba(0, 122, 255, 0.15) 0%, transparent 70%);
  }

  :root.light-theme .bg-gradient-2 {
    background: radial-gradient(circle, rgba(255, 45, 146, 0.15) 0%, transparent 70%);
  }

  :root.light-theme .bg-gradient-3 {
    background: radial-gradient(circle, rgba(50, 173, 230, 0.15) 0%, transparent 70%);
  }

  /* Floating Particles */
  .floating-particles {
    position: absolute;
    inset: 0;
  }

  .particle {
    position: absolute;
    width: 0.5rem;
    height: 0.5rem;
    background: linear-gradient(45deg, #8B5CF6, #EC4899);
    border-radius: 50%;
    opacity: 0.6;
  }

  :root.light-theme .particle {
    background: linear-gradient(45deg, #007AFF, #5856D6);
  }

  .particle-1 {
    top: 20%;
    left: 10%;
    animation: float-particle 8s ease-in-out infinite;
  }

  .particle-2 {
    top: 60%;
    left: 80%;
    animation: float-particle 10s ease-in-out infinite reverse;
    animation-delay: 2s;
  }

  .particle-3 {
    top: 30%;
    left: 70%;
    animation: float-particle 12s ease-in-out infinite;
    animation-delay: 4s;
  }

  .particle-4 {
    top: 80%;
    left: 20%;
    animation: float-particle 9s ease-in-out infinite reverse;
    animation-delay: 1s;
  }

  .particle-5 {
    top: 40%;
    left: 90%;
    animation: float-particle 11s ease-in-out infinite;
    animation-delay: 5s;
  }

  /* Hero Container */
  .hero-container {
    max-width: 75rem;
    margin: 0 auto;
    padding: 0 1.5rem;
    display: grid;
    grid-template-columns: 1fr;
    gap: 4rem;
    align-items: center;
    position: relative;
    z-index: 2;
  }

  @media (min-width: 64rem) {
    .hero-container {
      grid-template-columns: 1fr 1fr;
      gap: 6rem;
    }
  }

  /* Hero Content */
  .hero-content {
    text-align: center;
  }

  @media (min-width: 64rem) {
    .hero-content {
      text-align: left;
    }
  }

  .hero-icon {
    width: 5rem;
    height: 5rem;
    background: linear-gradient(135deg, #8B5CF6, #EC4899);
    border-radius: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 2rem;
    box-shadow: 0 1rem 3rem rgba(139, 92, 246, 0.4);
    animation: pulse-glow 3s ease-in-out infinite;
  }

  @media (min-width: 64rem) {
    .hero-icon {
      margin: 0 0 2rem 0;
    }
  }

  :root.light-theme .hero-icon {
    background: linear-gradient(135deg, #007AFF, #5856D6);
    box-shadow: 0 1rem 3rem rgba(0, 122, 255, 0.3);
  }

  .hero-icon ion-icon {
    font-size: 2.5rem;
    color: white;
  }

  .hero-title {
    font-size: clamp(2.5rem, 8vw, 4.5rem);
    font-weight: 700;
    font-family: 'Source Serif Pro', serif;
    background: linear-gradient(45deg, #8B5CF6, #EC4899, #06B6D4);
    background-size: 200% 200%;
    animation: gradient-shift 4s ease infinite;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin: 0 0 1.5rem 0;
    line-height: 1.1;
  }

  :root.light-theme .hero-title {
    background: linear-gradient(45deg, #007AFF, #5856D6, #AF52DE);
    background-size: 200% 200%;
    animation: gradient-shift 4s ease infinite;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-subtitle {
    font-size: clamp(1.125rem, 4vw, 1.5rem);
    color: #d1d5db;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.6;
    margin: 0 0 1.5rem 0;
    font-weight: 500;
  }

  :root.light-theme .hero-subtitle {
    color: #424245;
  }

  .hero-description {
    font-size: clamp(1rem, 3vw, 1.125rem);
    color: #9ca3af;
    font-family: 'Source Serif Pro', serif;
    line-height: 1.7;
    margin: 0 0 3rem 0;
    max-width: 32rem;
  }

  @media (min-width: 64rem) {
    .hero-description {
      max-width: none;
    }
  }

  :root.light-theme .hero-description {
    color: #6E6E73;
  }

  /* Hero Actions */
  .hero-actions {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 3rem;
  }

  @media (min-width: 48rem) {
    .hero-actions {
      flex-direction: row;
      gap: 1.5rem;
      justify-content: center;
    }
  }

  @media (min-width: 64rem) {
    .hero-actions {
      justify-content: flex-start;
    }
  }

  .btn-primary,
  .btn-secondary {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 1rem 2rem;
    border-radius: 0.75rem;
    font-weight: 500;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    border: none;
    white-space: nowrap;
  }

  .btn-primary {
    background: linear-gradient(45deg, #8B5CF6, #EC4899);
    color: white;
    box-shadow: 0 0.5rem 2rem rgba(139, 92, 246, 0.4);
  }

  .btn-primary:hover {
    transform: translateY(-0.25rem);
    box-shadow: 0 0.75rem 2.5rem rgba(139, 92, 246, 0.6);
  }

  :root.light-theme .btn-primary {
    background: #1D1D1F;
    box-shadow: 0 0.5rem 2rem rgba(29, 29, 31, 0.3);
  }

  :root.light-theme .btn-primary:hover {
    background: #2D2D2F;
    box-shadow: 0 0.75rem 2.5rem rgba(29, 29, 31, 0.4);
  }

  .btn-secondary {
    background: transparent;
    border: 2px solid rgba(139, 92, 246, 0.5);
    color: #d1d5db;
  }

  .btn-secondary:hover {
    background: rgba(139, 92, 246, 0.1);
    border-color: #8B5CF6;
    transform: translateY(-0.25rem);
    box-shadow: 0 0.5rem 1.5rem rgba(139, 92, 246, 0.3);
  }

  :root.light-theme .btn-secondary {
    background: transparent;
    border: 2px solid rgba(0, 122, 255, 0.5);
    color: #007AFF;
  }

  :root.light-theme .btn-secondary:hover {
    background: rgba(0, 122, 255, 0.1);
    border-color: #007AFF;
    box-shadow: 0 0.5rem 1.5rem rgba(0, 122, 255, 0.2);
  }

  .btn-primary ion-icon,
  .btn-secondary ion-icon {
    font-size: 1.125rem;
  }

  /* Hero Stats */
  .hero-stats {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2rem;
  }

  @media (min-width: 64rem) {
    .hero-stats {
      justify-content: flex-start;
    }
  }

  .stat-item {
    text-align: center;
  }

  .stat-number {
    font-size: 1.5rem;
    font-weight: 700;
    color: #8B5CF6;
    margin-bottom: 0.25rem;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .stat-number {
    color: #007AFF;
  }

  .stat-label {
    font-size: 0.875rem;
    color: #9ca3af;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-weight: 500;
  }

  :root.light-theme .stat-label {
    color: #8E8E93;
  }

  .stat-divider {
    width: 1px;
    height: 2rem;
    background: linear-gradient(180deg, transparent, rgba(139, 92, 246, 0.5), transparent);
  }

  :root.light-theme .stat-divider {
    background: linear-gradient(180deg, transparent, rgba(0, 122, 255, 0.3), transparent);
  }

  /* Hero Visual */
  .hero-visual {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .visual-container {
    position: relative;
    width: 100%;
    max-width: 30rem;
    height: 30rem;
  }

  .visual-main {
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(6, 182, 212, 0.1));
    border-radius: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    backdrop-filter: blur(0.5rem);
    border: 1px solid rgba(139, 92, 246, 0.2);
    position: relative;
    overflow: hidden;
  }

  :root.light-theme .visual-main {
    background: linear-gradient(135deg, rgba(0, 122, 255, 0.08), rgba(50, 173, 230, 0.08));
    border: 1px solid rgba(0, 122, 255, 0.15);
  }

  .visual-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
    padding: 2rem;
  }

  .grid-item {
    width: 4rem;
    height: 4rem;
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(236, 72, 153, 0.3));
    border-radius: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    backdrop-filter: blur(0.5rem);
    border: 1px solid rgba(139, 92, 246, 0.4);
    transition: all 0.3s ease;
  }

  :root.light-theme .grid-item {
    background: linear-gradient(135deg, rgba(0, 122, 255, 0.15), rgba(88, 86, 214, 0.15));
    border: 1px solid rgba(0, 122, 255, 0.3);
  }

  .grid-item:hover {
    transform: scale(1.1) rotate(5deg);
  }

  .grid-item ion-icon {
    font-size: 1.5rem;
    color: rgba(255, 255, 255, 0.8);
  }

  :root.light-theme .grid-item ion-icon {
    color: rgba(0, 122, 255, 0.7);
  }

  .item-1 {
    animation: float-item 6s ease-in-out infinite;
  }

  .item-2 {
    animation: float-item 8s ease-in-out infinite reverse;
    animation-delay: 1s;
  }

  .item-3 {
    animation: float-item 7s ease-in-out infinite;
    animation-delay: 2s;
  }

  .item-4 {
    animation: float-item 9s ease-in-out infinite reverse;
    animation-delay: 3s;
  }

  /* Floating Elements */
  .floating-elements {
    position: absolute;
    inset: 0;
  }

  .floating-element {
    position: absolute;
    width: 3rem;
    height: 3rem;
    background: linear-gradient(135deg, #EC4899, #06B6D4);
    border-radius: 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0.5rem 1.5rem rgba(236, 72, 153, 0.4);
  }

  :root.light-theme .floating-element {
    background: linear-gradient(135deg, #FF2D92, #32ADE6);
    box-shadow: 0 0.5rem 1.5rem rgba(255, 45, 146, 0.3);
  }

  .floating-element ion-icon {
    font-size: 1.25rem;
    color: white;
  }

  .element-1 {
    top: -1rem;
    right: 2rem;
    animation: float-element 8s ease-in-out infinite;
  }

  .element-2 {
    bottom: 2rem;
    left: -1rem;
    animation: float-element 10s ease-in-out infinite reverse;
    animation-delay: 2s;
  }

  .element-3 {
    top: 50%;
    right: -1rem;
    animation: float-element 9s ease-in-out infinite;
    animation-delay: 4s;
  }

  /* Scroll Indicator */
  .scroll-indicator {
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    animation: bounce 2s ease-in-out infinite;
  }

  .scroll-text {
    font-size: 0.875rem;
    color: #9ca3af;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  :root.light-theme .scroll-text {
    color: #8E8E93;
  }

  .scroll-arrow {
    width: 2rem;
    height: 2rem;
    background: rgba(139, 92, 246, 0.2);
    border: 1px solid rgba(139, 92, 246, 0.3);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  :root.light-theme .scroll-arrow {
    background: rgba(0, 122, 255, 0.1);
    border: 1px solid rgba(0, 122, 255, 0.2);
  }

  .scroll-arrow ion-icon {
    font-size: 1rem;
    color: #8B5CF6;
  }

  :root.light-theme .scroll-arrow ion-icon {
    color: #007AFF;
  }

  /* Animations */
  @keyframes gradient-shift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }

  @keyframes float-slow {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-3rem) rotate(5deg); }
  }

  @keyframes float-particle {
    0%, 100% { transform: translateY(0) translateX(0); }
    25% { transform: translateY(-1rem) translateX(0.5rem); }
    50% { transform: translateY(-0.5rem) translateX(-0.5rem); }
    75% { transform: translateY(-1.5rem) translateX(0.25rem); }
  }

  @keyframes float-item {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-0.5rem) rotate(2deg); }
  }

  @keyframes float-element {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-1rem) rotate(10deg); }
  }

  @keyframes pulse-glow {
    0%, 100% { 
      box-shadow: 0 1rem 3rem rgba(139, 92, 246, 0.4);
      transform: scale(1);
    }
    50% { 
      box-shadow: 0 1.5rem 4rem rgba(139, 92, 246, 0.6);
      transform: scale(1.05);
    }
  }

  @keyframes bounce {
    0%, 100% { transform: translateX(-50%) translateY(0); }
    50% { transform: translateX(-50%) translateY(-0.5rem); }
  }
</style>