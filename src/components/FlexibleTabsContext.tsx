import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveTableWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveTableWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveTableWrapperState = {
    isLoading: false,
    data: null,
    error: null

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
};

const AdaptiveTableWrapperContext = createContext<{
    state: AdaptiveTableWrapperState;
    dispatch: React.Dispatch<AdaptiveTableWrapperAction>;
} | undefined>(undefined);

const AdaptiveTableWrapperReducer = (state: AdaptiveTableWrapperState, action: AdaptiveTableWrapperAction): AdaptiveTableWrapperState => {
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

export const AdaptiveTableWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveTableWrapperReducer, initialState);

    return (
        <AdaptiveTableWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveTableWrapperContext.Provider>
    );
};

export const useAdaptiveTableWrapper = () => {
    const context = useContext(AdaptiveTableWrapperContext);
    if (!context) {
        throw new Error('useAdaptiveTableWrapper must be used within a AdaptiveTableWrapperProvider');
    }
    return context;
};