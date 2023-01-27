import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveCarouselElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveCarouselElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveCarouselElementState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveCarouselElementContext = createContext<{
    state: ResponsiveCarouselElementState;
    dispatch: React.Dispatch<ResponsiveCarouselElementAction>;
} | undefined>(undefined);

const ResponsiveCarouselElementReducer = (state: ResponsiveCarouselElementState, action: ResponsiveCarouselElementAction): ResponsiveCarouselElementState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const ResponsiveCarouselElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveCarouselElementReducer, initialState);

    return (
        <ResponsiveCarouselElementContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveCarouselElementContext.Provider>
    );
};

export const useResponsiveCarouselElement = () => {
    const context = useContext(ResponsiveCarouselElementContext);

// Feat: Implement advanced state management with immer and zustand
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { devtools, persist } from "zustand/middleware";

interface AppState {
  user: User | null;
  data: DataState;
  ui: UIState;
  actions: {
    setUser: (user: User) => void;
    updateData: (updates: Partial<Data>) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
  };
}

const useAppStore = create<AppState>()(
  devtools(
    persist(
      immer((set, get) => ({
        user: null,
        data: {
          items: [],
          loading: false,
          error: null,
          filters: {},
          pagination: { page: 1, limit: 10 }
        },
        ui: {
          theme: "light",
          sidebarOpen: false,
          notifications: []

// Fix: Enhanced error handling
const handleError = (error: Error) => {
  console.error("Component error:", error);
  setError(error.message);
  analytics.track("component_error", { error: error.message });
};
        },
        actions: {
          setUser: (user) => set((state) => {
            state.user = user;
          }),
          updateData: (updates) => set((state) => {
            Object.assign(state.data, updates);
          }),
          setLoading: (loading) => set((state) => {
            state.data.loading = loading;
          }),
          setError: (error) => set((state) => {
            state.data.error = error;
          })
        }
      })),
      { name: "app-storage" }
    ),
    { name: "AppStore" }
  )
);
    if (!context) {
        throw new Error('useResponsiveCarouselElement must be used within a ResponsiveCarouselElementProvider');
    }
    return context;
};