// ==================== APP CONTEXT ====================
import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Notification, Page } from '../api/types';

interface AppContextType {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  selectedProviderId: string | null;
  setSelectedProviderId: (id: string | null) => void;
  notifications: Notification[];
  addNotification: (message: string, type: Notification['type']) => void;
  removeNotification: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProviderId, setSelectedProviderId] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const addNotification = useCallback((message: string, type: Notification['type']) => {
    const id = 'n' + Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  }, []);

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const handleSetPage = useCallback((page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSetProviderId = useCallback((id: string | null) => {
    setSelectedProviderId(id);
    if (id) handleSetPage('detail');
  }, [handleSetPage]);

  const handleSetCategory = useCallback((category: string) => {
    setSelectedCategory(category);
    handleSetPage('browse');
  }, [handleSetPage]);

  return (
    <AppContext.Provider
      value={{
        currentPage,
        setCurrentPage: handleSetPage,
        selectedProviderId,
        setSelectedProviderId: handleSetProviderId,
        notifications,
        addNotification,
        removeNotification,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory: handleSetCategory,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
