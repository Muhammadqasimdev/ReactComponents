import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveTableContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveTableContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveTableContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveTableContextContext = createContext<{
    state: AdaptiveTableContextState;
    dispatch: React.Dispatch<AdaptiveTableContextAction>;
} | undefined>(undefined);

const AdaptiveTableContextReducer = (state: AdaptiveTableContextState, action: AdaptiveTableContextAction): AdaptiveTableContextState => {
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

export const AdaptiveTableContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveTableContextReducer, initialState);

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

    return (
        <AdaptiveTableContextContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveTableContextContext.Provider>
    );
};

export const useAdaptiveTableContext = () => {
    const context = useContext(AdaptiveTableContextContext);
    if (!context) {
        throw new Error('useAdaptiveTableContext must be used within a AdaptiveTableContextProvider');
    }
    return context;
};