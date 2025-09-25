<script lang="ts">
  import { isAdmin, isLoggedIn } from '../lib/stores';
  import { authenticateUser, verifyCode, resendCode } from '../lib/auth';

  // Login step: 'credentials' | 'verification' | 'success'
  let currentStep = 'credentials';
  
  // Form data
  let username = '';
  let password = '';
  let verificationCode = '';
  let sessionId = '';
  
  // UI states
  let showPassword = false;
  let isLoading = false;
  let errorMessage = '';
  let successMessage = '';
  let resendCooldown = 0;
  
  // Code input refs
  let codeInputs: HTMLInputElement[] = [];
  let codeDigits = ['', '', '', '', '', ''];

  function togglePassword() {
    showPassword = !showPassword;
  }

  async function handleCredentialsSubmit() {
    if (!username.trim() || !password.trim()) {
      errorMessage = 'Por favor, preencha todos os campos';
      return;
    }

    isLoading = true;
    errorMessage = '';
    successMessage = '';

    try {
      const response = await authenticateUser(username, password);
      
      if (response.success && response.requiresCode) {
        sessionId = response.token!;
        currentStep = 'verification';
        successMessage = response.message;
        
        // Focus first code input after transition
        setTimeout(() => {
          if (codeInputs[0]) {
            codeInputs[0].focus();
          }
        }, 300);
      } else {
        errorMessage = response.message;
      }
    } catch (error) {
      errorMessage = 'Erro de conexão. Tente novamente.';
    } finally {
      isLoading = false;
    }
  }

  async function handleCodeSubmit() {
    const code = codeDigits.join('');
    
    if (code.length !== 6) {
      errorMessage = 'Por favor, digite o código completo de 6 dígitos';
      return;
    }

    isLoading = true;
    errorMessage = '';

    try {
      const response = await verifyCode(sessionId, code);
      
      if (response.success) {
        currentStep = 'success';
        successMessage = response.message;
        
        // Complete login after success animation
        setTimeout(() => {
          isAdmin.set(true);
          isLoggedIn.set(true);
        }, 2000);
      } else {
        errorMessage = response.message;
        // Clear code inputs on error
        codeDigits = ['', '', '', '', '', ''];
        if (codeInputs[0]) {
          codeInputs[0].focus();
        }
      }
    } catch (error) {
      errorMessage = 'Erro de conexão. Tente novamente.';
    } finally {
      isLoading = false;
    }
  }

  async function handleResendCode() {
    if (resendCooldown > 0) return;
    
    isLoading = true;
    errorMessage = '';
    
    try {
      const response = await resendCode(sessionId);
      
      if (response.success) {
        successMessage = response.message;
        startResendCooldown();
      } else {
        errorMessage = response.message;
      }
    } catch (error) {
      errorMessage = 'Erro ao reenviar código. Tente novamente.';
    } finally {
      isLoading = false;
    }
  }

  function startResendCooldown() {
    resendCooldown = 60;
    const interval = setInterval(() => {
      resendCooldown--;
      if (resendCooldown <= 0) {
        clearInterval(interval);
      }
    }, 1000);
  }

  function handleCodeInput(index: number, event: Event) {
    const input = event.target as HTMLInputElement;
    const value = input.value.replace(/\D/g, ''); // Only digits
    
    if (value.length > 1) {
      // Handle paste
      const digits = value.slice(0, 6).split('');
      digits.forEach((digit, i) => {
        if (i < 6) {
          codeDigits[i] = digit;
        }
      });
      
      // Focus last filled input or next empty
      const nextIndex = Math.min(digits.length, 5);
      if (codeInputs[nextIndex]) {
        codeInputs[nextIndex].focus();
      }
    } else {
      codeDigits[index] = value;
      
      // Auto-focus next input
      if (value && index < 5 && codeInputs[index + 1]) {
        codeInputs[index + 1].focus();
      }
    }
    
    // Auto-submit when all digits are filled
    if (codeDigits.every(digit => digit !== '') && !isLoading) {
      handleCodeSubmit();
    }
  }

  function handleCodeKeydown(index: number, event: KeyboardEvent) {
    if (event.key === 'Backspace' && !codeDigits[index] && index > 0) {
      // Focus previous input on backspace
      codeInputs[index - 1].focus();
    } else if (event.key === 'ArrowLeft' && index > 0) {
      codeInputs[index - 1].focus();
    } else if (event.key === 'ArrowRight' && index < 5) {
      codeInputs[index + 1].focus();
    }
  }

  function goBackToCredentials() {
    currentStep = 'credentials';
    errorMessage = '';
    successMessage = '';
    codeDigits = ['', '', '', '', '', ''];
  }

  function handleKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      if (currentStep === 'credentials') {
        handleCredentialsSubmit();
      } else if (currentStep === 'verification') {
        handleCodeSubmit();
      }
    }
  }
</script>

<section class="admin-login">
  <!-- Background Effects -->
  <div class="login-bg">
    <div class="bg-gradient-1"></div>
    <div class="bg-gradient-2"></div>
    <div class="bg-gradient-3"></div>
  </div>

  <!-- Login Content -->
  <div class="login-container">
    <div class="login-card step-{currentStep}">
      
      {#if currentStep === 'credentials'}
        <!-- Step 1: Credentials -->
        <div class="login-header">
          <div class="login-icon">
            <ion-icon name="shield-checkmark-outline"></ion-icon>
          </div>
          <h1 class="login-title">Área Administrativa</h1>
          <p class="login-subtitle">
            Faça login para acessar o painel de controle
          </p>
        </div>

        <form class="login-form" on:submit|preventDefault={handleCredentialsSubmit}>
          <!-- Username Field -->
          <div class="form-group">
            <label class="form-label">Usuário</label>
            <div class="input-container">
              <ion-icon name="person-outline" class="input-icon"></ion-icon>
              <input
                type="text"
                class="form-input"
                placeholder="Digite seu usuário"
                bind:value={username}
                on:keypress={handleKeyPress}
                disabled={isLoading}
              />
            </div>
          </div>

          <!-- Password Field -->
          <div class="form-group">
            <label class="form-label">Senha</label>
            <div class="input-container">
              <ion-icon name="lock-closed-outline" class="input-icon"></ion-icon>
              {#if showPassword}
                <input
                  type="text"
                  class="form-input password-input"
                  placeholder="Digite sua senha"
                  bind:value={password}
                  on:keypress={handleKeyPress}
                  disabled={isLoading}
                />
              {:else}
                <input
                  type="password"
                  class="form-input password-input"
                  placeholder="Digite sua senha"
                  bind:value={password}
                  on:keypress={handleKeyPress}
                  disabled={isLoading}
                />
              {/if}
              <button
                type="button"
                class="password-toggle"
                on:click={togglePassword}
                disabled={isLoading}
              >
                <ion-icon name={showPassword ? 'eye-off-outline' : 'eye-outline'}></ion-icon>
              </button>
            </div>
          </div>

          <!-- Error/Success Message -->
          {#if errorMessage}
            <div class="message error-message">
              <ion-icon name="alert-circle-outline"></ion-icon>
              <span>{errorMessage}</span>
            </div>
          {/if}

          {#if successMessage}
            <div class="message success-message">
              <ion-icon name="checkmark-circle-outline"></ion-icon>
              <span>{successMessage}</span>
            </div>
          {/if}

          <!-- Submit Button -->
          <button type="submit" class="login-button" disabled={isLoading}>
            {#if isLoading}
              <div class="loading-spinner"></div>
              <span>Verificando...</span>
            {:else}
              <ion-icon name="log-in-outline"></ion-icon>
              <span>Continuar</span>
            {/if}
          </button>
        </form>

      {:else if currentStep === 'verification'}
        <!-- Step 2: Code Verification -->
        <div class="verification-header">
          <div class="verification-icon">
            <ion-icon name="mail-outline"></ion-icon>
          </div>
          <h1 class="verification-title">Código de Verificação</h1>
          <p class="verification-subtitle">
            Enviamos um código de 6 dígitos para seu email
          </p>
          <p class="verification-email">
            Verifique sua caixa de entrada e spam
          </p>
        </div>

        <div class="verification-form">
          <!-- Code Input -->
          <div class="code-input-group">
            <label class="code-label">Digite o código recebido</label>
            <div class="code-inputs">
              {#each codeDigits as digit, index}
                <input
                  bind:this={codeInputs[index]}
                  type="text"
                  class="code-input"
                  maxlength="6"
                  bind:value={codeDigits[index]}
                  on:input={(e) => handleCodeInput(index, e)}
                  on:keydown={(e) => handleCodeKeydown(index, e)}
                  disabled={isLoading}
                />
              {/each}
            </div>
          </div>

          <!-- Error/Success Message -->
          {#if errorMessage}
            <div class="message error-message">
              <ion-icon name="alert-circle-outline"></ion-icon>
              <span>{errorMessage}</span>
            </div>
          {/if}

          {#if successMessage}
            <div class="message success-message">
              <ion-icon name="checkmark-circle-outline"></ion-icon>
              <span>{successMessage}</span>
            </div>
          {/if}

          <!-- Action Buttons -->
          <div class="verification-actions">
            <button 
              type="button" 
              class="verify-button" 
              on:click={handleCodeSubmit}
              disabled={isLoading || codeDigits.some(d => !d)}
            >
              {#if isLoading}
                <div class="loading-spinner"></div>
                <span>Verificando...</span>
              {:else}
                <ion-icon name="checkmark-outline"></ion-icon>
                <span>Verificar Código</span>
              {/if}
            </button>

            <div class="resend-section">
              <p class="resend-text">Não recebeu o código?</p>
              <button 
                type="button" 
                class="resend-button"
                on:click={handleResendCode}
                disabled={isLoading || resendCooldown > 0}
              >
                {#if resendCooldown > 0}
                  <ion-icon name="time-outline"></ion-icon>
                  <span>Reenviar em {resendCooldown}s</span>
                {:else}
                  <ion-icon name="refresh-outline"></ion-icon>
                  <span>Reenviar código</span>
                {/if}
              </button>
            </div>

            <button 
              type="button" 
              class="back-button"
              on:click={goBackToCredentials}
              disabled={isLoading}
            >
              <ion-icon name="arrow-back-outline"></ion-icon>
              <span>Voltar ao login</span>
            </button>
          </div>
        </div>

      {:else if currentStep === 'success'}
        <!-- Step 3: Success -->
        <div class="success-content">
          <div class="success-icon">
            <ion-icon name="checkmark-circle"></ion-icon>
          </div>
          <h1 class="success-title">Login Realizado!</h1>
          <p class="success-subtitle">
            Redirecionando para o painel administrativo...
          </p>
          <div class="success-loader">
            <div class="loader-bar"></div>
          </div>
        </div>
      {/if}

      <!-- Demo Credentials (only show on credentials step) -->
      {#if currentStep === 'credentials'}
        <div class="demo-info">
          <div class="demo-header">
            <ion-icon name="information-circle-outline"></ion-icon>
            <span>Credenciais de Demonstração</span>
          </div>
          <div class="demo-credentials">
            <div class="demo-item">
              <span class="demo-label">Usuário:</span>
              <code class="demo-value">admin</code>
            </div>
            <div class="demo-item">
              <span class="demo-label">Senha:</span>
              <code class="demo-value">admin123</code>
            </div>
            <div class="demo-item">
              <span class="demo-label">Código:</span>
              <code class="demo-value">123456</code>
            </div>
          </div>
          <p class="demo-note">
            Use sempre o código fixo: 123456
          </p>
        </div>
      {/if}
    </div>
  </div>
</section>

<style>
  .admin-login {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    padding: 2rem 1rem;
  }

  /* Background Effects */
  .login-bg {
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
    top: -10rem;
    left: -10rem;
    width: 30rem;
    height: 30rem;
    background: radial-gradient(circle, #8B5CF6 0%, transparent 70%);
    animation: float-slow 8s ease-in-out infinite;
  }

  .bg-gradient-2 {
    top: 50%;
    right: -15rem;
    width: 35rem;
    height: 35rem;
    background: radial-gradient(circle, #EC4899 0%, transparent 70%);
    animation: float-slow 10s ease-in-out infinite reverse;
  }

  .bg-gradient-3 {
    bottom: -10rem;
    left: 30%;
    width: 25rem;
    height: 25rem;
    background: radial-gradient(circle, #06B6D4 0%, transparent 70%);
    animation: float-slow 9s ease-in-out infinite;
    animation-delay: 2s;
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

  /* Login Container */
  .login-container {
    position: relative;
    z-index: 2;
    width: 100%;
    max-width: 28rem;
  }

  .login-card {
    background: rgba(26, 26, 35, 0.8);
    backdrop-filter: blur(1rem);
    border: 1px solid rgba(139, 92, 246, 0.3);
    border-radius: 2rem;
    padding: 3rem;
    box-shadow: 0 2rem 4rem rgba(0, 0, 0, 0.3);
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    min-height: 32rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  :root.light-theme .login-card {
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid rgba(0, 0, 0, 0.08);
    box-shadow: 0 2rem 4rem rgba(0, 0, 0, 0.1);
  }

  /* Step Transitions */
  .step-verification {
    transform: scale(1.02);
    border-color: rgba(6, 182, 212, 0.4);
  }

  .step-success {
    transform: scale(1.05);
    border-color: rgba(16, 185, 129, 0.4);
  }

  /* Headers */
  .login-header,
  .verification-header {
    text-align: center;
    margin-bottom: 2rem;
  }

  .login-icon,
  .verification-icon {
    width: 4rem;
    height: 4rem;
    border-radius: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
    box-shadow: 0 0.5rem 2rem rgba(139, 92, 246, 0.4);
    transition: all 0.3s ease;
  }

  .login-icon {
    background: linear-gradient(135deg, #8B5CF6, #EC4899);
  }

  .verification-icon {
    background: linear-gradient(135deg, #06B6D4, #10B981);
    animation: pulse-glow 2s ease-in-out infinite;
  }

  :root.light-theme .login-icon {
    background: linear-gradient(135deg, #007AFF, #5856D6);
    box-shadow: 0 0.5rem 2rem rgba(0, 122, 255, 0.3);
  }

  :root.light-theme .verification-icon {
    background: linear-gradient(135deg, #32ADE6, #30D158);
  }

  .login-icon ion-icon,
  .verification-icon ion-icon {
    font-size: 2rem;
    color: white;
  }

  .login-title,
  .verification-title {
    font-size: 1.75rem;
    font-weight: 700;
    color: white;
    margin: 0 0 0.5rem 0;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .login-title,
  :root.light-theme .verification-title {
    color: #1D1D1F;
  }

  .login-subtitle,
  .verification-subtitle {
    color: #9ca3af;
    margin: 0 0 0.5rem 0;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .login-subtitle,
  :root.light-theme .verification-subtitle {
    color: #6E6E73;
  }

  .verification-email {
    color: #06B6D4;
    font-size: 0.875rem;
    font-weight: 500;
    margin: 0;
  }

  :root.light-theme .verification-email {
    color: #32ADE6;
  }

  /* Form Styles */
  .login-form,
  .verification-form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    margin-bottom: 2rem;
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

  .input-container {
    position: relative;
    display: flex;
    align-items: center;
  }

  .input-icon {
    position: absolute;
    left: 1rem;
    font-size: 1.125rem;
    color: #9ca3af;
    z-index: 1;
  }

  :root.light-theme .input-icon {
    color: #8E8E93;
  }

  .form-input {
    width: 100%;
    padding: 1rem 1rem 1rem 3rem;
    background: rgba(45, 45, 58, 0.5);
    border: 1px solid rgba(75, 85, 99, 0.5);
    border-radius: 0.75rem;
    color: white;
    font-size: 1rem;
    transition: all 0.3s ease;
  }

  :root.light-theme .form-input {
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid rgba(0, 0, 0, 0.08);
    color: #1D1D1F;
  }

  .form-input::placeholder {
    color: #9ca3af;
  }

  :root.light-theme .form-input::placeholder {
    color: #8E8E93;
  }

  .form-input:focus {
    outline: none;
    border-color: #8B5CF6;
    box-shadow: 0 0 0 0.125rem rgba(139, 92, 246, 0.2);
    background: rgba(45, 45, 58, 0.8);
  }

  :root.light-theme .form-input:focus {
    border-color: #007AFF;
    box-shadow: 0 0 0 0.125rem rgba(0, 122, 255, 0.2);
    background: rgba(255, 255, 255, 1);
  }

  .password-input {
    padding-right: 3rem;
  }

  .password-toggle {
    position: absolute;
    right: 1rem;
    background: none;
    border: none;
    color: #9ca3af;
    cursor: pointer;
    padding: 0.25rem;
    border-radius: 0.25rem;
    transition: all 0.3s ease;
  }

  :root.light-theme .password-toggle {
    color: #8E8E93;
  }

  .password-toggle:hover {
    color: #8B5CF6;
    background: rgba(139, 92, 246, 0.1);
  }

  :root.light-theme .password-toggle:hover {
    color: #007AFF;
    background: rgba(0, 122, 255, 0.1);
  }

  .password-toggle ion-icon {
    font-size: 1.125rem;
  }

  /* Code Input */
  .code-input-group {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    align-items: center;
  }

  .code-label {
    font-size: 0.875rem;
    font-weight: 500;
    color: #d1d5db;
    text-align: center;
  }

  :root.light-theme .code-label {
    color: #1D1D1F;
  }

  .code-inputs {
    display: flex;
    gap: 0.75rem;
    justify-content: center;
  }

  .code-input {
    width: 3rem;
    height: 3rem;
    background: rgba(45, 45, 58, 0.5);
    border: 2px solid rgba(75, 85, 99, 0.5);
    border-radius: 0.75rem;
    color: white;
    font-size: 1.25rem;
    font-weight: 600;
    text-align: center;
    transition: all 0.3s ease;
  }

  :root.light-theme .code-input {
    background: rgba(255, 255, 255, 0.9);
    border: 2px solid rgba(0, 0, 0, 0.08);
    color: #1D1D1F;
  }

  .code-input:focus {
    outline: none;
    border-color: #06B6D4;
    box-shadow: 0 0 0 0.125rem rgba(6, 182, 212, 0.2);
    background: rgba(45, 45, 58, 0.8);
    transform: scale(1.05);
  }

  :root.light-theme .code-input:focus {
    border-color: #32ADE6;
    box-shadow: 0 0 0 0.125rem rgba(50, 173, 230, 0.2);
    background: rgba(255, 255, 255, 1);
  }

  /* Messages */
  .message {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1rem;
    border-radius: 0.5rem;
    font-size: 0.875rem;
    animation: slideIn 0.3s ease;
  }

  .error-message {
    background: rgba(239, 68, 68, 0.1);
    border: 1px solid rgba(239, 68, 68, 0.3);
    color: #fca5a5;
  }

  :root.light-theme .error-message {
    background: rgba(255, 59, 48, 0.1);
    border: 1px solid rgba(255, 59, 48, 0.2);
    color: #FF3B30;
  }

  .success-message {
    background: rgba(16, 185, 129, 0.1);
    border: 1px solid rgba(16, 185, 129, 0.3);
    color: #6ee7b7;
  }

  :root.light-theme .success-message {
    background: rgba(48, 209, 88, 0.1);
    border: 1px solid rgba(48, 209, 88, 0.2);
    color: #30D158;
  }

  .message ion-icon {
    font-size: 1rem;
    flex-shrink: 0;
  }

  /* Buttons */
  .login-button,
  .verify-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 1rem 2rem;
    border: none;
    border-radius: 0.75rem;
    color: white;
    font-weight: 500;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 0.5rem 2rem rgba(139, 92, 246, 0.4);
  }

  .login-button {
    background: linear-gradient(45deg, #8B5CF6, #EC4899);
  }

  .verify-button {
    background: linear-gradient(45deg, #06B6D4, #10B981);
    box-shadow: 0 0.5rem 2rem rgba(6, 182, 212, 0.4);
  }

  :root.light-theme .login-button {
    background: #1D1D1F;
    box-shadow: 0 0.5rem 2rem rgba(29, 29, 31, 0.3);
  }

  :root.light-theme .verify-button {
    background: linear-gradient(45deg, #32ADE6, #30D158);
    box-shadow: 0 0.5rem 2rem rgba(50, 173, 230, 0.3);
  }

  .login-button:hover:not(:disabled),
  .verify-button:hover:not(:disabled) {
    transform: translateY(-0.125rem);
  }

  .login-button:hover:not(:disabled) {
    box-shadow: 0 0.75rem 2.5rem rgba(139, 92, 246, 0.6);
  }

  .verify-button:hover:not(:disabled) {
    box-shadow: 0 0.75rem 2.5rem rgba(6, 182, 212, 0.6);
  }

  :root.light-theme .login-button:hover:not(:disabled) {
    background: #2D2D2F;
    box-shadow: 0 0.75rem 2.5rem rgba(29, 29, 31, 0.4);
  }

  .login-button:disabled,
  .verify-button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  /* Verification Actions */
  .verification-actions {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    align-items: center;
  }

  .resend-section {
    text-align: center;
  }

  .resend-text {
    color: #9ca3af;
    font-size: 0.875rem;
    margin: 0 0 0.5rem 0;
  }

  :root.light-theme .resend-text {
    color: #8E8E93;
  }

  .resend-button,
  .back-button {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    padding: 0.5rem 1rem;
    background: transparent;
    border: 1px solid rgba(75, 85, 99, 0.5);
    border-radius: 0.5rem;
    color: #d1d5db;
    font-size: 0.875rem;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  :root.light-theme .resend-button,
  :root.light-theme .back-button {
    border: 1px solid rgba(0, 0, 0, 0.08);
    color: #424245;
  }

  .resend-button:hover:not(:disabled),
  .back-button:hover:not(:disabled) {
    background: rgba(139, 92, 246, 0.1);
    border-color: rgba(139, 92, 246, 0.5);
    color: white;
  }

  :root.light-theme .resend-button:hover:not(:disabled),
  :root.light-theme .back-button:hover:not(:disabled) {
    background: rgba(0, 122, 255, 0.1);
    border-color: rgba(0, 122, 255, 0.3);
    color: #007AFF;
  }

  .resend-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Success Content */
  .success-content {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
  }

  .success-icon {
    width: 5rem;
    height: 5rem;
    background: linear-gradient(135deg, #10B981, #34D399);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: successPulse 2s ease-in-out infinite;
  }

  .success-icon ion-icon {
    font-size: 2.5rem;
    color: white;
  }

  .success-title {
    font-size: 2rem;
    font-weight: 700;
    color: white;
    margin: 0;
    font-family: 'Source Serif Pro', serif;
  }

  :root.light-theme .success-title {
    color: #1D1D1F;
  }

  .success-subtitle {
    color: #9ca3af;
    margin: 0;
  }

  :root.light-theme .success-subtitle {
    color: #6E6E73;
  }

  .success-loader {
    width: 100%;
    height: 0.25rem;
    background: rgba(75, 85, 99, 0.3);
    border-radius: 0.125rem;
    overflow: hidden;
  }

  .loader-bar {
    height: 100%;
    background: linear-gradient(90deg, #10B981, #34D399);
    border-radius: 0.125rem;
    animation: loadingBar 2s ease-in-out;
  }

  /* Loading Spinner */
  .loading-spinner {
    width: 1rem;
    height: 1rem;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-top: 2px solid white;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  /* Demo Info */
  .demo-info {
    background: rgba(45, 45, 58, 0.3);
    border: 1px solid rgba(75, 85, 99, 0.3);
    border-radius: 1rem;
    padding: 1.5rem;
  }

  :root.light-theme .demo-info {
    background: rgba(0, 0, 0, 0.02);
    border: 1px solid rgba(0, 0, 0, 0.06);
  }

  .demo-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
    color: #d1d5db;
    font-size: 0.875rem;
    font-weight: 500;
  }

  :root.light-theme .demo-header {
    color: #424245;
  }

  .demo-header ion-icon {
    font-size: 1rem;
    color: #8B5CF6;
  }

  :root.light-theme .demo-header ion-icon {
    color: #007AFF;
  }

  .demo-credentials {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-bottom: 1rem;
  }

  .demo-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .demo-label {
    color: #9ca3af;
    font-size: 0.875rem;
  }

  :root.light-theme .demo-label {
    color: #8E8E93;
  }

  .demo-value {
    background: rgba(139, 92, 246, 0.2);
    border: 1px solid rgba(139, 92, 246, 0.3);
    padding: 0.25rem 0.5rem;
    border-radius: 0.25rem;
    font-family: 'Monaco', 'Menlo', monospace;
    font-size: 0.75rem;
    color: #d1d5db;
  }

  :root.light-theme .demo-value {
    background: rgba(0, 122, 255, 0.1);
    border: 1px solid rgba(0, 122, 255, 0.2);
    color: #007AFF;
  }

  .demo-note {
    color: #9ca3af;
    font-size: 0.75rem;
    margin: 0;
    text-align: center;
  }

  :root.light-theme .demo-note {
    color: #8E8E93;
  }

  /* Animations */
  @keyframes float-slow {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-2rem) rotate(5deg); }
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  @keyframes slideIn {
    0% { 
      opacity: 0; 
      transform: translateY(-0.5rem); 
    }
    100% { 
      opacity: 1; 
      transform: translateY(0); 
    }
  }

  @keyframes pulse-glow {
    0%, 100% { 
      box-shadow: 0 0.5rem 2rem rgba(6, 182, 212, 0.4);
      transform: scale(1);
    }
    50% { 
      box-shadow: 0 1rem 3rem rgba(6, 182, 212, 0.6);
      transform: scale(1.05);
    }
  }

  @keyframes successPulse {
    0%, 100% { 
      transform: scale(1);
      box-shadow: 0 0 2rem rgba(16, 185, 129, 0.4);
    }
    50% { 
      transform: scale(1.1);
      box-shadow: 0 0 3rem rgba(16, 185, 129, 0.6);
    }
  }

  @keyframes loadingBar {
    0% { width: 0%; }
    100% { width: 100%; }
  }

  /* Responsive */
  @media (max-width: 32rem) {
    .login-card {
      padding: 2rem;
      margin: 1rem;
    }

    .code-inputs {
      gap: 0.5rem;
    }

    .code-input {
      width: 2.5rem;
      height: 2.5rem;
      font-size: 1rem;
    }

    .demo-item {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.25rem;
    }
  }
</style>