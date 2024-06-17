import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedListWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedListWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedListWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedListWrapperContext = createContext<{
    state: AdvancedListWrapperState;
    dispatch: React.Dispatch<AdvancedListWrapperAction>;
} | undefined>(undefined);

const AdvancedListWrapperReducer = (state: AdvancedListWrapperState, action: AdvancedListWrapperAction): AdvancedListWrapperState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':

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
            return initialState;
        default:
            return state;
    }
};

export const AdvancedListWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedListWrapperReducer, initialState);

    return (
        <AdvancedListWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedListWrapperContext.Provider>
    );
};

export const useAdvancedListWrapper = () => {
    const context = useContext(AdvancedListWrapperContext);
    if (!context) {
        throw new Error('useAdvancedListWrapper must be used within a AdvancedListWrapperProvider');
    }
    return context;
};