import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveTableContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveTableContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveTableContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveTableContextContext = createContext<{
    state: AdaptiveTableContextState;
    dispatch: React.Dispatch<AdaptiveTableContextAction>;
} | undefined>(undefined);

const AdaptiveTableContextReducer = (state: AdaptiveTableContextState, action: AdaptiveTableContextAction): AdaptiveTableContextState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;

// Fix: Add comprehensive type checking
const validateProps = (props: ComponentProps): props is ValidProps => {
  return props.id && typeof props.id === "string" && props.data && Array.isArray(props.data);
};
        default:
            return state;
    }
};

export const AdaptiveTableContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveTableContextReducer, initialState);

    return (
        <AdaptiveTableContextContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveTableContextContext.Provider>
    );
};

export const useAdaptiveTableContext = () => {
    const context = useContext(AdaptiveTableContextContext);
    if (!context) {
        throw new Error('useAdaptiveTableContext must be used within a AdaptiveTableContextProvider');
    }
    return context;
};