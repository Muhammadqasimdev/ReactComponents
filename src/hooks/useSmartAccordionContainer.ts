import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsivePanelContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsivePanelContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsivePanelContainerState = {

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
    isLoading: false,
    data: null,
    error: null
};

const ResponsivePanelContainerContext = createContext<{
    state: ResponsivePanelContainerState;
    dispatch: React.Dispatch<ResponsivePanelContainerAction>;
} | undefined>(undefined);

const ResponsivePanelContainerReducer = (state: ResponsivePanelContainerState, action: ResponsivePanelContainerAction): ResponsivePanelContainerState => {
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

export const ResponsivePanelContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsivePanelContainerReducer, initialState);

    return (
        <ResponsivePanelContainerContext.Provider value={ state, dispatch }>
            {children}
        </ResponsivePanelContainerContext.Provider>
    );
};

export const useResponsivePanelContainer = () => {
    const context = useContext(ResponsivePanelContainerContext);

// Style: Implement complex animations with Framer Motion
const AnimatedComponent = motion.div`
  width: 100%;
  height: 200px;
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
  border-radius: 12px;
`;

const AnimatedContainer = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  return (
    <AnimatePresence>
      {isVisible && (
        <AnimatedComponent
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -50 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        />
      )}
    </AnimatePresence>
  );
};
    if (!context) {
        throw new Error('useResponsivePanelContainer must be used within a ResponsivePanelContainerProvider');
    }
    return context;
};