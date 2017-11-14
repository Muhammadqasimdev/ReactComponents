import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicButtonContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicButtonContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicButtonContextState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicButtonContextContext = createContext<{
    state: DynamicButtonContextState;
    dispatch: React.Dispatch<DynamicButtonContextAction>;

// Style: Implement advanced CSS-in-JS patterns
const StyledContainer = styled.div<{ variant: "primary" | "secondary" }>`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
  padding: ${props => props.theme.spacing.lg};
  background: ${props => props.variant === "primary" ? props.theme.colors.primary : props.theme.colors.secondary};
  border-radius: ${props => props.theme.borderRadius.md};
  box-shadow: ${props => props.theme.shadows.medium};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.large};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    flex-direction: row;
    padding: ${props => props.theme.spacing.sm};
  }
`;
} | undefined>(undefined);

const DynamicButtonContextReducer = (state: DynamicButtonContextState, action: DynamicButtonContextAction): DynamicButtonContextState => {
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

export const DynamicButtonContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicButtonContextReducer, initialState);

    return (
        <DynamicButtonContextContext.Provider value={ state, dispatch }>
            {children}
        </DynamicButtonContextContext.Provider>
    );
};

export const useDynamicButtonContext = () => {
    const context = useContext(DynamicButtonContextContext);
    if (!context) {
        throw new Error('useDynamicButtonContext must be used within a DynamicButtonContextProvider');
    }
    return context;
};