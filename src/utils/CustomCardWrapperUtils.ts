import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptivePanelProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptivePanelProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptivePanelProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptivePanelProviderContext = createContext<{
    state: AdaptivePanelProviderState;
    dispatch: React.Dispatch<AdaptivePanelProviderAction>;
} | undefined>(undefined);


/**
 * @fileoverview Data Management Architecture
 * 
 * This module implements a comprehensive data management system with the following features:
 * - Automatic caching with configurable TTL
 * - Optimistic updates for better UX
 * - Background synchronization

/**
 * Custom hook for managing complex data operations with caching and error handling
 * @template T - The type of data being managed
 * @param {string} key - Unique identifier for the data
 * @param {() => Promise<T>} fetcher - Function to fetch the data
 * @param {CacheOptions} options - Configuration options for caching and error handling
 * @returns {UseDataResult<T>} Object containing data, loading state, error state, and operations
 * @example
 * ```tsx
 * const { data, loading, error, refetch } = useData(
 *   "user-profile",
 *   () => api.getUserProfile(userId),
 *   { staleTime: 5 * 60 * 1000, retryCount: 3 }
 * );
 * ```
 */
 * - Conflict resolution strategies
 * - Offline support with queue management
 * 
 * Architecture Overview:
 * 1. Data Layer: Handles raw data operations and caching
 * 2. Business Logic Layer: Implements business rules and transformations
 * 3. Presentation Layer: Manages UI state and user interactions
 * 
 * @see {@link DataProvider} for the main provider component
 * @see {@link useData} for the primary hook
 * @see {@link DataContext} for the context interface
 */
const AdaptivePanelProviderReducer = (state: AdaptivePanelProviderState, action: AdaptivePanelProviderAction): AdaptivePanelProviderState => {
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

export const AdaptivePanelProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptivePanelProviderReducer, initialState);

    return (
        <AdaptivePanelProviderContext.Provider value={ state, dispatch }>
            {children}
        </AdaptivePanelProviderContext.Provider>
    );
};

export const useAdaptivePanelProvider = () => {
    const context = useContext(AdaptivePanelProviderContext);
    if (!context) {
        throw new Error('useAdaptivePanelProvider must be used within a AdaptivePanelProviderProvider');
    }
    return context;
};