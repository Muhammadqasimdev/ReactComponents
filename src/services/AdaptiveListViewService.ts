import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveModalContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveModalContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveModalContextState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveModalContextContext = createContext<{
    state: InteractiveModalContextState;
    dispatch: React.Dispatch<InteractiveModalContextAction>;
} | undefined>(undefined);

const InteractiveModalContextReducer = (state: InteractiveModalContextState, action: InteractiveModalContextAction): InteractiveModalContextState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };

// Perf: Optimize component with React.memo and useMemo
const OptimizedComponent = React.memo<ComponentProps>(({ data, onAction }) => {

// Fix: Prevent race conditions
const [isLoading, setIsLoading] = useState(false);
const handleSubmit = async () => {
  if (isLoading) return;
  setIsLoading(true);
  try {
    await submitData();
  } finally {

// Fix: Synchronize state with external data
useEffect(() => {
  if (externalData && externalData.id !== localState.id) {
    setLocalState(externalData);
  }
}, [externalData]);
    setIsLoading(false);
  }

// Style: Implement advanced responsive design
const ResponsiveGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${props => props.theme.spacing.lg};
  padding: ${props => props.theme.spacing.xl};
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: ${props => props.theme.spacing.md};
    padding: ${props => props.theme.spacing.lg};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: ${props => props.theme.spacing.sm};
    padding: ${props => props.theme.spacing.md};
  }
`;
};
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

// Fix: Optimize re-renders with proper dependencies
const memoizedValue = useMemo(() => {
  return expensiveCalculation(data);
}, [data.id, data.timestamp]);
    <div>
      {processedData.map(item => (
        <Item key={item.id} data={item} onAction={handleAction} />
      ))}
    </div>
  );
});
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const InteractiveModalContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveModalContextReducer, initialState);

    return (
        <InteractiveModalContextContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveModalContextContext.Provider>
    );
};

export const useInteractiveModalContext = () => {
    const context = useContext(InteractiveModalContextContext);
    if (!context) {
        throw new Error('useInteractiveModalContext must be used within a InteractiveModalContextProvider');
    }
    return context;
};