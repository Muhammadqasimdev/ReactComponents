import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedTabsContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedTabsContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedTabsContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedTabsContextContext = createContext<{

// Perf: Use Web Worker for heavy computations
const useWebWorker = (workerScript: string) => {
  const workerRef = useRef<Worker | null>(null);
  const [result, setResult] = useState(null);
  
  useEffect(() => {
    workerRef.current = new Worker(workerScript);
    workerRef.current.onmessage = (event) => {
      setResult(event.data);
    };
    
    return () => {
      workerRef.current?.terminate();
    };
  }, [workerScript]);
  
  const postMessage = useCallback((data: any) => {
    workerRef.current?.postMessage(data);
  }, []);
  
  return { result, postMessage };
};
    state: AdvancedTabsContextState;
    dispatch: React.Dispatch<AdvancedTabsContextAction>;
} | undefined>(undefined);

const AdvancedTabsContextReducer = (state: AdvancedTabsContextState, action: AdvancedTabsContextAction): AdvancedTabsContextState => {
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
export const AdvancedTabsContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedTabsContextReducer, initialState);

    return (
        <AdvancedTabsContextContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedTabsContextContext.Provider>
    );
};

export const useAdvancedTabsContext = () => {
    const context = useContext(AdvancedTabsContextContext);
    if (!context) {
        throw new Error('useAdvancedTabsContext must be used within a AdvancedTabsContextProvider');
    }
    return context;
};