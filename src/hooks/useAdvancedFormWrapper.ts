import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveTableContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveTableContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveTableContainerState = {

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
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveTableContainerContext = createContext<{
    state: ResponsiveTableContainerState;
    dispatch: React.Dispatch<ResponsiveTableContainerAction>;
} | undefined>(undefined);

const ResponsiveTableContainerReducer = (state: ResponsiveTableContainerState, action: ResponsiveTableContainerAction): ResponsiveTableContainerState => {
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

export const ResponsiveTableContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveTableContainerReducer, initialState);

    return (
        <ResponsiveTableContainerContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveTableContainerContext.Provider>
    );
};

export const useResponsiveTableContainer = () => {
    const context = useContext(ResponsiveTableContainerContext);
    if (!context) {
        throw new Error('useResponsiveTableContainer must be used within a ResponsiveTableContainerProvider');
    }
    return context;
};