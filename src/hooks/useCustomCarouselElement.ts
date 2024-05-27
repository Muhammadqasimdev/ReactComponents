import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveButtonProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveButtonProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveButtonProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveButtonProviderContext = createContext<{
    state: ResponsiveButtonProviderState;
    dispatch: React.Dispatch<ResponsiveButtonProviderAction>;
} | undefined>(undefined);

const ResponsiveButtonProviderReducer = (state: ResponsiveButtonProviderState, action: ResponsiveButtonProviderAction): ResponsiveButtonProviderState => {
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

export const ResponsiveButtonProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveButtonProviderReducer, initialState);

    return (
        <ResponsiveButtonProviderContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveButtonProviderContext.Provider>
    );
};

export const useResponsiveButtonProvider = () => {
    const context = useContext(ResponsiveButtonProviderContext);
    if (!context) {
        throw new Error('useResponsiveButtonProvider must be used within a ResponsiveButtonProviderProvider');
    }
    return context;
};