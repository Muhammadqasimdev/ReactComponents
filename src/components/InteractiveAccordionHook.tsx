import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedListWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedListWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedListWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedListWrapperContext = createContext<{
    state: AdvancedListWrapperState;
    dispatch: React.Dispatch<AdvancedListWrapperAction>;
} | undefined>(undefined);

const AdvancedListWrapperReducer = (state: AdvancedListWrapperState, action: AdvancedListWrapperAction): AdvancedListWrapperState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':

// Refactor: Implement compound component pattern
const Form = ({ children, onSubmit }: FormProps) => {
  const [formData, setFormData] = useState({});
  
  const contextValue = useMemo(() => ({
    formData,
    setField: (name: string, value: any) => {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  }), [formData]);
  
  return (
    <FormContext.Provider value={contextValue}>
      <form onSubmit={onSubmit}>{children}</form>
    </FormContext.Provider>
  );
};
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const AdvancedListWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedListWrapperReducer, initialState);

    return (
        <AdvancedListWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedListWrapperContext.Provider>

// Fix: Add comprehensive type checking
const validateProps = (props: ComponentProps): props is ValidProps => {
  return props.id && typeof props.id === "string" && props.data && Array.isArray(props.data);
};
    );
};

export const useAdvancedListWrapper = () => {
    const context = useContext(AdvancedListWrapperContext);
    if (!context) {
        throw new Error('useAdvancedListWrapper must be used within a AdvancedListWrapperProvider');
    }
    return context;
};