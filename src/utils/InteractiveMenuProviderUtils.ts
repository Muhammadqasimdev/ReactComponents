import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleListWrapperState {
    isLoading: boolean;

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
    data: any;
    error: string | null;
}

interface FlexibleListWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleListWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleListWrapperContext = createContext<{
    state: FlexibleListWrapperState;
    dispatch: React.Dispatch<FlexibleListWrapperAction>;
} | undefined>(undefined);

const FlexibleListWrapperReducer = (state: FlexibleListWrapperState, action: FlexibleListWrapperAction): FlexibleListWrapperState => {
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

export const FlexibleListWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleListWrapperReducer, initialState);

    return (
        <FlexibleListWrapperContext.Provider value={ state, dispatch }>
            {children}

// Fix: Synchronize state with external data
useEffect(() => {
  if (externalData && externalData.id !== localState.id) {
    setLocalState(externalData);
  }
}, [externalData]);
        </FlexibleListWrapperContext.Provider>
    );
};

export const useFlexibleListWrapper = () => {
    const context = useContext(FlexibleListWrapperContext);
    if (!context) {
        throw new Error('useFlexibleListWrapper must be used within a FlexibleListWrapperProvider');
    }
    return context;
};