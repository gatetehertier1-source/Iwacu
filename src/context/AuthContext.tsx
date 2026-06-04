import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type UserRole = 'buyer' | 'vendor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  joined: string;
  totalSpent?: number;
  rating?: number;
  productsSold?: number;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  switchRole: (role: UserRole) => void; // For demo purposes
}

const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Amina Uwase',
    email: 'amina@iwacu.rw',
    role: 'buyer',
    avatar: 'https://picsum.photos/id/64/128/128',
    joined: 'March 2024',
    totalSpent: 1240000,
    rating: 4.8,
  },
  {
    id: 'u2',
    name: 'Jean Claude Nkurunziza',
    email: 'jean@artisan.rw',
    role: 'vendor',
    avatar: 'https://picsum.photos/id/65/128/128',
    joined: 'January 2023',
    productsSold: 342,
    rating: 4.9,
  },
  {
    id: 'u3',
    name: 'Admin IWACU',
    email: 'admin@iwacu.rw',
    role: 'admin',
    avatar: 'https://picsum.photos/id/66/128/128',
    joined: 'November 2022',
  },
];

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  login: async () => false,
  register: async () => false,
  logout: () => {},
  switchRole: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('iwacu_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string, _password: string): Promise<boolean> => {
    // Mock login - accept any email with password "demo"
    const foundUser = mockUsers.find(u => u.email === email) || {
      id: 'u' + Date.now(),
      name: email.split('@')[0].replace('.', ' ').replace(/^\w/, c => c.toUpperCase()),
      email,
      role: 'buyer' as UserRole,
      joined: 'May 2025',
      totalSpent: 245000,
      rating: 4.5,
    };

    setUser(foundUser);
    localStorage.setItem('iwacu_user', JSON.stringify(foundUser));
    return true;
  };

  const register = async (name: string, email: string, _password: string, role: UserRole = 'buyer'): Promise<boolean> => {
    const newUser: User = {
      id: 'u' + Date.now(),
      name,
      email,
      role,
      joined: 'May 2025',
      totalSpent: role === 'buyer' ? 0 : undefined,
      productsSold: role === 'vendor' ? 0 : undefined,
      rating: 5.0,
    };

    setUser(newUser);
    localStorage.setItem('iwacu_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('iwacu_user');
  };

  const switchRole = (newRole: UserRole) => {
    if (!user) return;
    const updated = { ...user, role: newRole };
    setUser(updated);
    localStorage.setItem('iwacu_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
