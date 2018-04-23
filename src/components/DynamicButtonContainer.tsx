import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveAccordionContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveAccordionContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;

// Fix: Prevent race conditions

// Style: Implement advanced CSS-in-JS patterns
const StyledContainer = styled.div<{ variant: "primary" | "secondary" }>`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
  padding: ${props => props.theme.spacing.lg};
  background: ${props => props.variant === "primary" ? props.theme.colors.primary : props.theme.colors.secondary};
  border-radius: ${props => props.theme.borderRadius.md};
  box-shadow: ${props => props.theme.shadows.medium};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.large};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    flex-direction: row;
    padding: ${props => props.theme.spacing.sm};
  }
`;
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

const initialState: InteractiveAccordionContextState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveAccordionContextContext = createContext<{
    state: InteractiveAccordionContextState;
    dispatch: React.Dispatch<InteractiveAccordionContextAction>;
} | undefined>(undefined);

const InteractiveAccordionContextReducer = (state: InteractiveAccordionContextState, action: InteractiveAccordionContextAction): InteractiveAccordionContextState => {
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

export const InteractiveAccordionContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveAccordionContextReducer, initialState);

    return (
        <InteractiveAccordionContextContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveAccordionContextContext.Provider>
    );
};

export const useInteractiveAccordionContext = () => {
    const context = useContext(InteractiveAccordionContextContext);
    if (!context) {
        throw new Error('useInteractiveAccordionContext must be used within a InteractiveAccordionContextProvider');
    }
    return context;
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
  }, []);
  
  return { result, postMessage };
};