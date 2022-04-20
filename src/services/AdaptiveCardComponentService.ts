import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveFormWrapperState {
    isLoading: boolean;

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
    data: any;
    error: string | null;
}

interface AdaptiveFormWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveFormWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveFormWrapperContext = createContext<{
    state: AdaptiveFormWrapperState;
    dispatch: React.Dispatch<AdaptiveFormWrapperAction>;
} | undefined>(undefined);


// Style: Implement advanced CSS-in-JS patterns
const StyledContainer = styled.div<{ variant: "primary" | "secondary" }>`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
  padding: ${props => props.theme.spacing.lg};
  background: ${props => props.variant === "primary" ? props.theme.colors.primary : props.theme.colors.secondary};

// Fix: Prevent memory leaks in useEffect
useEffect(() => {
  const controller = new AbortController();
  fetchData(controller.signal);
  return () => controller.abort();
}, [deps]);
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
const AdaptiveFormWrapperReducer = (state: AdaptiveFormWrapperState, action: AdaptiveFormWrapperAction): AdaptiveFormWrapperState => {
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

export const AdaptiveFormWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveFormWrapperReducer, initialState);

    return (
        <AdaptiveFormWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveFormWrapperContext.Provider>
    );
};

export const useAdaptiveFormWrapper = () => {
    const context = useContext(AdaptiveFormWrapperContext);
    if (!context) {
        throw new Error('useAdaptiveFormWrapper must be used within a AdaptiveFormWrapperProvider');
    }
    return context;
};