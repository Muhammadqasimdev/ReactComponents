import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleAccordionHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleAccordionHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleAccordionHookState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleAccordionHookContext = createContext<{
    state: FlexibleAccordionHookState;
    dispatch: React.Dispatch<FlexibleAccordionHookAction>;
} | undefined>(undefined);

// Refactor: Extract custom hook for complex logic
const useDataManager = (initialData: Data[]) => {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const updateData = useCallback(async (updates: Partial<Data>[]) => {
    setLoading(true);
    try {
      const result = await api.updateData(updates);
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);
  
  return { data, loading, error, updateData };
};

const FlexibleAccordionHookReducer = (state: FlexibleAccordionHookState, action: FlexibleAccordionHookAction): FlexibleAccordionHookState => {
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

export const FlexibleAccordionHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleAccordionHookReducer, initialState);

    return (
        <FlexibleAccordionHookContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleAccordionHookContext.Provider>
    );

// Fix: Enhanced error handling
const handleError = (error: Error) => {
  console.error("Component error:", error);
  setError(error.message);
  analytics.track("component_error", { error: error.message });
};
};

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

export const useFlexibleAccordionHook = () => {
    const context = useContext(FlexibleAccordionHookContext);
    if (!context) {
        throw new Error('useFlexibleAccordionHook must be used within a FlexibleAccordionHookProvider');
    }
    return context;
};