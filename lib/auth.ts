
import { User, AuthSession, UserRole } from '../types';

const MOCK_USERS: User[] = [
  { id: 'u1', email: 'admin@techlatte.com', name: 'Master Brewer', role: 'admin' },
  { id: 'u2', email: 'editor@techlatte.com', name: 'Tech Barista', role: 'editor' },
  { id: 'u3', email: 'demo@techlatte.com', name: 'Guest Taster', role: 'viewer' },
];

const SESSION_KEY = 'tech_latte_session';

export const auth = {
  login: async (email: string, password: string): Promise<User> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const user = MOCK_USERS.find(u => u.email === email);
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      return user;
    }
    throw new Error('帳號或密碼錯誤');
  },

  logout: () => {
    localStorage.removeItem(SESSION_KEY);
  },

  getSession: (): User | null => {
    const session = localStorage.getItem(SESSION_KEY);
    return session ? JSON.parse(session) : null;
  },

  hasPermission: (user: User | null, action: 'create' | 'edit' | 'delete' | 'reorder'): boolean => {
    if (!user) return false;
    if (user.role === 'admin') return true;
    if (user.role === 'editor') return action === 'edit';
    return false; // viewer can do nothing but watch
  }
};
