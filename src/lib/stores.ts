import { writable } from 'svelte/store';
import type { Post } from './types';

// Theme store with localStorage persistence
function createThemeStore() {
  const defaultTheme = 'dark';
  
  // Get initial theme from localStorage or default
  const initialTheme = !import.meta.env.SSR ? 
    localStorage.getItem('theme') || defaultTheme : 
    defaultTheme;
  
  const { subscribe, set, update } = writable(initialTheme);
  
  return {
    subscribe,
    set: (value: string) => {
      if (!import.meta.env.SSR) {
        localStorage.setItem('theme', value);
        // Also set as cookie for SSR
        document.cookie = `theme=${value}; path=/; max-age=31536000`; // 1 year
      }
      set(value);
    },
    toggle: () => update(theme => {
      const newTheme = theme === 'dark' ? 'light' : 'dark';
      if (!import.meta.env.SSR) {
        localStorage.setItem('theme', newTheme);
        document.cookie = `theme=${newTheme}; path=/; max-age=31536000`;
      }
      return newTheme;
    })
  };
}

export const theme = createThemeStore();
export const currentPage = writable('home');
export const selectedPost = writable<Post | null>(null);
export const isAdmin = writable(false);
export const isLoggedIn = writable(false);
export const adminCurrentPage = writable('dashboard');
export const selectedAdminPost = writable<Post | null>(null);

// Mock data for demonstration
export const posts = writable<Post[]>([
  {
    id: '1',
    title: 'O Futuro da Tecnologia: Entre o Real e o Virtual',
    content: `
      <p>Vivemos em uma era onde as fronteiras entre o real e o virtual se dissolvem cada vez mais. A tecnologia não é mais apenas uma ferramenta, mas uma extensão da nossa consciência.</p>
      
      <h2>A Revolução Digital</h2>
      <p>Cada linha de código escrita é um passo em direção a um futuro onde a imaginação se torna realidade. Os desenvolvedores de hoje são os arquitetos do amanhã.</p>
      
      <h2>Reflexões sobre o Progresso</h2>
      <p>Mas com grande poder vem grande responsabilidade. Como podemos garantir que a tecnologia sirva à humanidade, e não o contrário?</p>
    `,
    excerpt: 'Explorando as fronteiras entre realidade e virtualidade na era digital.',
    author: 'Alex Chen',
    date: '2025-01-15',
    category: 'Tecnologia',
    tags: ['futuro', 'tecnologia', 'virtual'],
    readTime: 5,
    featured: true
  },
  {
    id: '2',
    title: 'Minimalismo Digital: Menos é Mais',
    content: `
      <p>O minimalismo digital não é sobre ter menos tecnologia, mas sobre usar a tecnologia de forma mais intencional.</p>
      
      <h2>Princípios do Design Limpo</h2>
      <p>Cada pixel tem seu propósito. Cada interação deve ser significativa.</p>
    `,
    excerpt: 'Como o minimalismo pode transformar nossa relação com a tecnologia.',
    author: 'Marina Santos',
    date: '2025-01-12',
    category: 'Design',
    tags: ['minimalismo', 'design', 'ux'],
    readTime: 3
  },
  {
    id: '3',
    title: 'Neon Dreams: A Estética do Amanhã',
    content: `
      <p>A estética vaporwave nos ensina sobre nostalgia e futurismo, criando uma ponte única entre passado e futuro.</p>
      
      <h2>Cores e Emoções</h2>
      <p>Cada gradiente conta uma história. Cada neon desperta uma emoção.</p>
    `,
    excerpt: 'Explorando a influência da estética vaporwave no design moderno.',
    author: 'Rio Nakamura',
    date: '2025-01-10',
    category: 'Arte',
    tags: ['vaporwave', 'estética', 'arte'],
    readTime: 4
  }
]);

export const categories = writable([
  { id: '1', name: 'Tecnologia', description: 'Últimas tendências tech', color: 'from-neon-purple to-neon-pink' },
  { id: '2', name: 'Design', description: 'Arte e experiência', color: 'from-neon-pink to-neon-cyan' },
  { id: '3', name: 'Arte', description: 'Criatividade e expressão', color: 'from-neon-cyan to-neon-green' },
]);