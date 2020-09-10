import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleListElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleListElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleListElementState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleListElementContext = createContext<{
    state: FlexibleListElementState;
    dispatch: React.Dispatch<FlexibleListElementAction>;
} | undefined>(undefined);

const FlexibleListElementReducer = (state: FlexibleListElementState, action: FlexibleListElementAction): FlexibleListElementState => {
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
    }
};

export const FlexibleListElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleListElementReducer, initialState);

    return (
        <FlexibleListElementContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleListElementContext.Provider>
    );
};

export const useFlexibleListElement = () => {
    const context = useContext(FlexibleListElementContext);
    if (!context) {
        throw new Error('useFlexibleListElement must be used within a FlexibleListElementProvider');
    }
    return context;
};