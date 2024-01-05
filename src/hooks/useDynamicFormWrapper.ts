import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveFormContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveFormContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveFormContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveFormContextContext = createContext<{
    state: AdaptiveFormContextState;
    dispatch: React.Dispatch<AdaptiveFormContextAction>;
} | undefined>(undefined);

const AdaptiveFormContextReducer = (state: AdaptiveFormContextState, action: AdaptiveFormContextAction): AdaptiveFormContextState => {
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

export const AdaptiveFormContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveFormContextReducer, initialState);

    return (
        <AdaptiveFormContextContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveFormContextContext.Provider>
    );
};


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
export const useAdaptiveFormContext = () => {
    const context = useContext(AdaptiveFormContextContext);
    if (!context) {
        throw new Error('useAdaptiveFormContext must be used within a AdaptiveFormContextProvider');
    }
    return context;
};