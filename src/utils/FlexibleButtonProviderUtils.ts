import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedCardElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedCardElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedCardElementState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedCardElementContext = createContext<{
    state: AdvancedCardElementState;
    dispatch: React.Dispatch<AdvancedCardElementAction>;
} | undefined>(undefined);

const AdvancedCardElementReducer = (state: AdvancedCardElementState, action: AdvancedCardElementAction): AdvancedCardElementState => {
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
export const AdvancedCardElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedCardElementReducer, initialState);

    return (
        <AdvancedCardElementContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedCardElementContext.Provider>
    );
};

export const useAdvancedCardElement = () => {
    const context = useContext(AdvancedCardElementContext);
    if (!context) {
        throw new Error('useAdvancedCardElement must be used within a AdvancedCardElementProvider');
    }
    return context;
};