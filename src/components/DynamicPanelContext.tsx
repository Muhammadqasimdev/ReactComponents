import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveListContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveListContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveListContextState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveListContextContext = createContext<{
    state: ResponsiveListContextState;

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
    dispatch: React.Dispatch<ResponsiveListContextAction>;
} | undefined>(undefined);

const ResponsiveListContextReducer = (state: ResponsiveListContextState, action: ResponsiveListContextAction): ResponsiveListContextState => {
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

export const ResponsiveListContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveListContextReducer, initialState);

    return (
        <ResponsiveListContextContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveListContextContext.Provider>
    );
};

export const useResponsiveListContext = () => {
    const context = useContext(ResponsiveListContextContext);
    if (!context) {
        throw new Error('useResponsiveListContext must be used within a ResponsiveListContextProvider');
    }
    return context;
};