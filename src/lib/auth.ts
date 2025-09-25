// Backend simulation for authentication
export interface AuthResponse {
  success: boolean;
  message: string;
  requiresCode?: boolean;
  token?: string;
}

export interface CodeVerificationResponse {
  success: boolean;
  message: string;
  token?: string;
}

// Simulate user database
const users = [
  {
    username: 'admin',
    password: 'admin123',
    email: 'admin@oreduto.com'
  }
];

// Simulate code storage (in real app, this would be in database with expiration)
let verificationCodes: { [key: string]: { code: string; expires: number; email: string } } = {};

export async function authenticateUser(username: string, password: string): Promise<AuthResponse> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const user = users.find(u => u.username === username && u.password === password);
  
  if (!user) {
    return {
      success: false,
      message: 'Credenciais inválidas. Verifique seu usuário e senha.'
    };
  }
  
  // Fixed mock code for demo
  const code = '123456';
  const sessionId = Date.now().toString();
  
  // Store code with 5 minutes expiration
  verificationCodes[sessionId] = {
    code,
    expires: Date.now() + 5 * 60 * 1000, // 5 minutes
    email: user.email
  };
  
  // Simulate sending email (in real app, send actual email)
  console.log(`📧 Código de verificação enviado para ${user.email}: ${code}`);
  
  return {
    success: true,
    message: 'Código de verificação enviado para seu email.',
    requiresCode: true,
    token: sessionId // This would be a proper session token in real app
  };
}

export async function verifyCode(sessionId: string, code: string): Promise<CodeVerificationResponse> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const storedData = verificationCodes[sessionId];
  
  if (!storedData) {
    return {
      success: false,
      message: 'Sessão expirada. Faça login novamente.'
    };
  }
  
  if (Date.now() > storedData.expires) {
    delete verificationCodes[sessionId];
    return {
      success: false,
      message: 'Código expirado. Faça login novamente.'
    };
  }
  
  if (storedData.code !== code) {
    return {
      success: false,
      message: 'Código inválido. Verifique e tente novamente.'
    };
  }
  
  // Clean up used code
  delete verificationCodes[sessionId];
  
  return {
    success: true,
    message: 'Login realizado com sucesso!',
    token: 'auth_token_' + Date.now() // This would be a proper JWT in real app
  };
}

export async function resendCode(sessionId: string): Promise<AuthResponse> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const storedData = verificationCodes[sessionId];
  
  if (!storedData) {
    return {
      success: false,
      message: 'Sessão expirada. Faça login novamente.'
    };
  }
  
  // Fixed mock code for demo
  const newCode = '123456';
  
  // Update stored code with new expiration
  verificationCodes[sessionId] = {
    ...storedData,
    code: newCode,
    expires: Date.now() + 5 * 60 * 1000
  };
  
  console.log(`📧 Novo código enviado para ${storedData.email}: ${newCode}`);
  
  return {
    success: true,
    message: 'Novo código enviado para seu email.'
  };
}