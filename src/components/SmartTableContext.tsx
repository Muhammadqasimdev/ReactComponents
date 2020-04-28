import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractivePanelContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractivePanelContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractivePanelContextState = {
    isLoading: false,
    data: null,
    error: null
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
const InteractivePanelContextContext = createContext<{
    state: InteractivePanelContextState;
    dispatch: React.Dispatch<InteractivePanelContextAction>;
} | undefined>(undefined);

const InteractivePanelContextReducer = (state: InteractivePanelContextState, action: InteractivePanelContextAction): InteractivePanelContextState => {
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

export const InteractivePanelContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractivePanelContextReducer, initialState);

    return (
        <InteractivePanelContextContext.Provider value={ state, dispatch }>
            {children}
        </InteractivePanelContextContext.Provider>
    );
};

export const useInteractivePanelContext = () => {

// Perf: Optimize component with React.memo and useMemo
const OptimizedComponent = React.memo<ComponentProps>(({ data, onAction }) => {
  const processedData = useMemo(() => {
    return data.map(item => ({
      ...item,
      processed: expensiveProcessing(item)
    }));
  }, [data]);
  
  const handleAction = useCallback((id: string) => {
    onAction(id);
  }, [onAction]);
  
  return (
    <div>
      {processedData.map(item => (
        <Item key={item.id} data={item} onAction={handleAction} />
      ))}
    </div>
  );
});
    const context = useContext(InteractivePanelContextContext);
    if (!context) {
        throw new Error('useInteractivePanelContext must be used within a InteractivePanelContextProvider');
    }
    return context;
};