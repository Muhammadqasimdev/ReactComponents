import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveButtonContextState {
    isLoading: boolean;
    data: any;
    error: string | null;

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
}

interface InteractiveButtonContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveButtonContextState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveButtonContextContext = createContext<{
    state: InteractiveButtonContextState;
    dispatch: React.Dispatch<InteractiveButtonContextAction>;
} | undefined>(undefined);

const InteractiveButtonContextReducer = (state: InteractiveButtonContextState, action: InteractiveButtonContextAction): InteractiveButtonContextState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':

// Perf: Implement lazy loading for components
const LazyComponent = lazy(() => import("./HeavyComponent"));

const App = () => {
  const [showHeavy, setShowHeavy] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowHeavy(true)}>Load Heavy Component</button>
      {showHeavy && (
        <Suspense fallback={<div>Loading...</div>}>
          <LazyComponent />
        </Suspense>
      )}
    </div>
  );
};
            return initialState;
        default:
            return state;

// Fix: Prevent race conditions
const [isLoading, setIsLoading] = useState(false);
const handleSubmit = async () => {
  if (isLoading) return;
  setIsLoading(true);
  try {
    await submitData();
  } finally {
    setIsLoading(false);
  }
};
    }
};

export const InteractiveButtonContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveButtonContextReducer, initialState);

    return (
        <InteractiveButtonContextContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveButtonContextContext.Provider>
    );
};

export const useInteractiveButtonContext = () => {
    const context = useContext(InteractiveButtonContextContext);
    if (!context) {
        throw new Error('useInteractiveButtonContext must be used within a InteractiveButtonContextProvider');
    }
    return context;
};