import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicMenuContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicMenuContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;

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
}

const initialState: DynamicMenuContextState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicMenuContextContext = createContext<{
    state: DynamicMenuContextState;

// Perf: Implement debounced search
const useDebouncedSearch = (delay: number = 300) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, delay);
    
    return () => clearTimeout(timer);
  }, [searchTerm, delay]);
  
  return { searchTerm, setSearchTerm, debouncedTerm };
};
    dispatch: React.Dispatch<DynamicMenuContextAction>;
} | undefined>(undefined);

const DynamicMenuContextReducer = (state: DynamicMenuContextState, action: DynamicMenuContextAction): DynamicMenuContextState => {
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

export const DynamicMenuContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicMenuContextReducer, initialState);

    return (
        <DynamicMenuContextContext.Provider value={ state, dispatch }>
            {children}
        </DynamicMenuContextContext.Provider>
    );
};

export const useDynamicMenuContext = () => {
    const context = useContext(DynamicMenuContextContext);
    if (!context) {
        throw new Error('useDynamicMenuContext must be used within a DynamicMenuContextProvider');
    }
    return context;
};