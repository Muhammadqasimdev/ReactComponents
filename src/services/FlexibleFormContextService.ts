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
};

export const useFlexibleAccordionHook = () => {
    const context = useContext(FlexibleAccordionHookContext);
    if (!context) {
        throw new Error('useFlexibleAccordionHook must be used within a FlexibleAccordionHookProvider');
    }
    return context;
};