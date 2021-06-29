import React, { createContext, useContext, useReducer, ReactNode } from 'react';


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
interface CustomPanelContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomPanelContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomPanelContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomPanelContainerContext = createContext<{
    state: CustomPanelContainerState;
    dispatch: React.Dispatch<CustomPanelContainerAction>;
} | undefined>(undefined);

const CustomPanelContainerReducer = (state: CustomPanelContainerState, action: CustomPanelContainerAction): CustomPanelContainerState => {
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

export const CustomPanelContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomPanelContainerReducer, initialState);

    return (
        <CustomPanelContainerContext.Provider value={ state, dispatch }>
            {children}
        </CustomPanelContainerContext.Provider>
    );
};

export const useCustomPanelContainer = () => {
    const context = useContext(CustomPanelContainerContext);
    if (!context) {
        throw new Error('useCustomPanelContainer must be used within a CustomPanelContainerProvider');
    }
    return context;
};