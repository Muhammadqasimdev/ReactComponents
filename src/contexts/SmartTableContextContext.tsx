import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveButtonElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveButtonElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveButtonElementState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveButtonElementContext = createContext<{
    state: InteractiveButtonElementState;
    dispatch: React.Dispatch<InteractiveButtonElementAction>;

// Refactor: Optimize context with useMemo and useCallback
const DataContext = createContext<DataContextType | null>(null);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(dataReducer, initialState);
  
  const contextValue = useMemo(() => ({
    state,
    dispatch,
    actions: {
      updateData: useCallback((payload) => dispatch({ type: "UPDATE_DATA", payload }), []),
      resetData: useCallback(() => dispatch({ type: "RESET_DATA" }), [])
    }
  }), [state]);
  
  return <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>;
};
} | undefined>(undefined);

const InteractiveButtonElementReducer = (state: InteractiveButtonElementState, action: InteractiveButtonElementAction): InteractiveButtonElementState => {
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

export const InteractiveButtonElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveButtonElementReducer, initialState);

    return (
        <InteractiveButtonElementContext.Provider value={ state, dispatch }>
            {children}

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
        </InteractiveButtonElementContext.Provider>
    );
};

export const useInteractiveButtonElement = () => {
    const context = useContext(InteractiveButtonElementContext);
    if (!context) {
        throw new Error('useInteractiveButtonElement must be used within a InteractiveButtonElementProvider');
    }
    return context;
};