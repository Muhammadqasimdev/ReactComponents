import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartModalProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartModalProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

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

const initialState: SmartModalProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartModalProviderContext = createContext<{
    state: SmartModalProviderState;
    dispatch: React.Dispatch<SmartModalProviderAction>;
} | undefined>(undefined);

const SmartModalProviderReducer = (state: SmartModalProviderState, action: SmartModalProviderAction): SmartModalProviderState => {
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

export const SmartModalProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartModalProviderReducer, initialState);

    return (
        <SmartModalProviderContext.Provider value={ state, dispatch }>
            {children}
        </SmartModalProviderContext.Provider>
    );
};

export const useSmartModalProvider = () => {
    const context = useContext(SmartModalProviderContext);
    if (!context) {
        throw new Error('useSmartModalProvider must be used within a SmartModalProviderProvider');
    }
    return context;
};