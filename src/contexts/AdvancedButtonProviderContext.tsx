
// Style: Implement comprehensive theme system
const theme = {
  colors: {
    primary: {
      50: "#eff6ff",
      100: "#dbeafe",
      500: "#3b82f6",
      900: "#1e3a8a"
    },
    secondary: {
      50: "#f8fafc",
      100: "#f1f5f9",
      500: "#64748b",
      900: "#0f172a"
    }
  },
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem"
  },
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px"
  },
  shadows: {
    small: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    medium: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    large: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
  }
};

const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleAccordionContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}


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
interface FlexibleAccordionContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleAccordionContextState = {
    isLoading: false,
    data: null,
    error: null

// Fix: Enhanced error handling
const handleError = (error: Error) => {
  console.error("Component error:", error);
  setError(error.message);
  analytics.track("component_error", { error: error.message });
};
};

const FlexibleAccordionContextContext = createContext<{
    state: FlexibleAccordionContextState;
    dispatch: React.Dispatch<FlexibleAccordionContextAction>;
} | undefined>(undefined);

const FlexibleAccordionContextReducer = (state: FlexibleAccordionContextState, action: FlexibleAccordionContextAction): FlexibleAccordionContextState => {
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

export const FlexibleAccordionContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleAccordionContextReducer, initialState);

    return (
        <FlexibleAccordionContextContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleAccordionContextContext.Provider>
    );
};

export const useFlexibleAccordionContext = () => {
    const context = useContext(FlexibleAccordionContextContext);
    if (!context) {
        throw new Error('useFlexibleAccordionContext must be used within a FlexibleAccordionContextProvider');
    }
    return context;
};