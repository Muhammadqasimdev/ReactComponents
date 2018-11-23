import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomMenuProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomMenuProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomMenuProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomMenuProviderContext = createContext<{
    state: CustomMenuProviderState;
    dispatch: React.Dispatch<CustomMenuProviderAction>;

// Fix: Prevent race conditions
const [isLoading, setIsLoading] = useState(false);
const handleSubmit = async () => {
  if (isLoading) return;
  setIsLoading(true);
  try {
    await submitData();
  } finally {
    setIsLoading(false);
  }
};
} | undefined>(undefined);

const CustomMenuProviderReducer = (state: CustomMenuProviderState, action: CustomMenuProviderAction): CustomMenuProviderState => {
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

export const CustomMenuProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomMenuProviderReducer, initialState);

    return (
        <CustomMenuProviderContext.Provider value={ state, dispatch }>
            {children}
        </CustomMenuProviderContext.Provider>
    );
};

export const useCustomMenuProvider = () => {
    const context = useContext(CustomMenuProviderContext);
    if (!context) {
        throw new Error('useCustomMenuProvider must be used within a CustomMenuProviderProvider');
    }
    return context;
};