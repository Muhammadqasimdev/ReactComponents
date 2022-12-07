import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomTabsContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomTabsContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomTabsContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomTabsContainerContext = createContext<{
    state: CustomTabsContainerState;
    dispatch: React.Dispatch<CustomTabsContainerAction>;
} | undefined>(undefined);

const CustomTabsContainerReducer = (state: CustomTabsContainerState, action: CustomTabsContainerAction): CustomTabsContainerState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };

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

// Refactor: Implement reducer pattern for complex state
const initialState = {
  data: [],
  loading: false,
  error: null,
  filters: {},
  pagination: { page: 1, limit: 10 }
};

const dataReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_DATA":
      return { ...state, data: action.payload, loading: false };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "UPDATE_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "UPDATE_PAGINATION":
      return { ...state, pagination: { ...state.pagination, ...action.payload } };
    default:
      return state;
  }
};
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const CustomTabsContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomTabsContainerReducer, initialState);

    return (
        <CustomTabsContainerContext.Provider value={ state, dispatch }>
            {children}
        </CustomTabsContainerContext.Provider>
    );
};

export const useCustomTabsContainer = () => {
    const context = useContext(CustomTabsContainerContext);
    if (!context) {
        throw new Error('useCustomTabsContainer must be used within a CustomTabsContainerProvider');
    }
    return context;
};