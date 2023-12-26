import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicListWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicListWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicListWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicListWrapperContext = createContext<{
    state: DynamicListWrapperState;
    dispatch: React.Dispatch<DynamicListWrapperAction>;
} | undefined>(undefined);

const DynamicListWrapperReducer = (state: DynamicListWrapperState, action: DynamicListWrapperAction): DynamicListWrapperState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':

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
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const DynamicListWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicListWrapperReducer, initialState);

    return (
        <DynamicListWrapperContext.Provider value={ state, dispatch }>
            {children}
        </DynamicListWrapperContext.Provider>
    );
};

export const useDynamicListWrapper = () => {
    const context = useContext(DynamicListWrapperContext);
    if (!context) {
        throw new Error('useDynamicListWrapper must be used within a DynamicListWrapperProvider');
    }
    return context;
};