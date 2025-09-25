export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  date: string;
  createdAt: string;
  updatedAt: string;
  category: string;
  tags: string[];
  readTime: number;
  featured?: boolean;
  status: 'published' | 'draft' | 'private' | 'scheduled' | 'deleted';
  scheduledDate?: string;
  views?: number;
  likes?: number;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  color: string;
}

export interface Comment {
  id: string;
  postId: string;
  author: string;
  email: string;
  content: string;
  date: string;
  status: 'approved' | 'pending' | 'spam' | 'deleted';
  parentId?: string;
}

export interface AdminStats {
  totalPosts: number;
  publishedPosts: number;
  draftPosts: number;
  scheduledPosts: number;
  totalComments: number;
  pendingComments: number;
  totalViews: number;
  totalLikes: number;
}