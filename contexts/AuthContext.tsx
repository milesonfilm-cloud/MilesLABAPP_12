import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import type { User } from '../types';

// NOTE: This is a mock authentication using localStorage.
// DO NOT use this in a production environment.
const USERS_STORAGE_KEY = 'milesonfilm-users';
const CURRENT_USER_STORAGE_KEY = 'milesonfilm-currentUser';

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, password_not_used: string) => Promise<User>;
  register: (name: string, email: string, password_not_used: string) => Promise<User>;
  logout: () => void;
  updateUser: (updatedUser: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock function to get users from localStorage
const getStoredUsers = (): User[] => {
  try {
    const users = localStorage.getItem(USERS_STORAGE_KEY);
    return users ? JSON.parse(users) : [];
  } catch (e) {
    return [];
  }
};

// Mock function to get current user from localStorage
const getStoredCurrentUser = (users: User[]): User | null => {
  try {
    const userId = localStorage.getItem(CURRENT_USER_STORAGE_KEY);
    if (!userId) return null;
    return users.find(u => u.id === userId) || null;
  } catch (e) {
    return null;
  }
}

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(getStoredUsers);
  const [currentUser, setCurrentUser] = useState<User | null>(() => getStoredCurrentUser(users));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUsers = getStoredUsers();
    setUsers(storedUsers);
    setCurrentUser(getStoredCurrentUser(storedUsers));
    setLoading(false);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
      if (currentUser) {
        localStorage.setItem(CURRENT_USER_STORAGE_KEY, currentUser.id);
      } else {
        localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
      }
    } catch (error) {
      console.error("Could not save auth data to localStorage", error);
    }
  }, [users, currentUser]);

  const login = async (email: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (user) {
          setCurrentUser(user);
          resolve(user);
        } else {
          reject(new Error('User not found. Please register first.'));
        }
      }, 500);
    });
  };

  const register = async (name: string, email: string): Promise<User> => {
      return new Promise((resolve, reject) => {
          setTimeout(() => {
              if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
                  return reject(new Error('An account with this email already exists.'));
              }
              const newUser: User = {
                  id: `user-${new Date().getTime()}`,
                  name,
                  email,
              };
              setUsers(prev => [...prev, newUser]);
              setCurrentUser(newUser);
              resolve(newUser);
          }, 500);
      });
  };

  const logout = () => {
    setCurrentUser(null);
  };
  
  const updateUser = (updatedUser: User) => {
    setUsers(prevUsers => prevUsers.map(u => u.id === updatedUser.id ? updatedUser : u));
    setCurrentUser(updatedUser);
  };

  if (loading) {
    return null; // Or a loading spinner
  }

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
