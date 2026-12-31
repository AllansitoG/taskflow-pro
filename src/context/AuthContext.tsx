import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export interface DemoUser {
  id: string;
  name: string;
  role: 'admin' | 'member';
}

const DEMO_USERS: DemoUser[] = [
  { id: 'USR-01', name: 'Tú', role: 'admin' },
  { id: 'USR-02', name: 'Compi', role: 'member' },
  { id: 'USR-03', name: 'Invitado', role: 'member' },
];

const STORAGE_KEY = 'taskflow-active-user';

interface AuthContextValue {
  user: DemoUser;
  users: DemoUser[];
  selectUser: (userId: string) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userId, setUserId] = useState<string>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return DEMO_USERS.some((u) => u.id === saved) ? (saved as string) : DEMO_USERS[0].id;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, userId);
  }, [userId]);

  const user = DEMO_USERS.find((u) => u.id === userId) ?? DEMO_USERS[0];

  return (
    <AuthContext.Provider
      value={{
        user,
        users: DEMO_USERS,
        selectUser: setUserId,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return ctx;
}
