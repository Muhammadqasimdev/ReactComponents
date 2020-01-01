import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveAccordionContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveAccordionContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveAccordionContextState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveAccordionContextContext = createContext<{
    state: ResponsiveAccordionContextState;
    dispatch: React.Dispatch<ResponsiveAccordionContextAction>;
} | undefined>(undefined);

const ResponsiveAccordionContextReducer = (state: ResponsiveAccordionContextState, action: ResponsiveAccordionContextAction): ResponsiveAccordionContextState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };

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
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const ResponsiveAccordionContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveAccordionContextReducer, initialState);

    return (
        <ResponsiveAccordionContextContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveAccordionContextContext.Provider>
    );
};

export const useResponsiveAccordionContext = () => {
    const context = useContext(ResponsiveAccordionContextContext);
    if (!context) {
        throw new Error('useResponsiveAccordionContext must be used within a ResponsiveAccordionContextProvider');
    }
    return context;
};