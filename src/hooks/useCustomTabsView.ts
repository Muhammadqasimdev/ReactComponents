import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveModalContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveModalContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveModalContextState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveModalContextContext = createContext<{
    state: ResponsiveModalContextState;
    dispatch: React.Dispatch<ResponsiveModalContextAction>;
} | undefined>(undefined);

const ResponsiveModalContextReducer = (state: ResponsiveModalContextState, action: ResponsiveModalContextAction): ResponsiveModalContextState => {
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

export const ResponsiveModalContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveModalContextReducer, initialState);

    return (
        <ResponsiveModalContextContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveModalContextContext.Provider>
    );
};

export const useResponsiveModalContext = () => {
    const context = useContext(ResponsiveModalContextContext);
    if (!context) {
        throw new Error('useResponsiveModalContext must be used within a ResponsiveModalContextProvider');
    }
    return context;
};