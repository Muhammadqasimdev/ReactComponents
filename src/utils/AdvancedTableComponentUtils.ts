import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveMenuHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveMenuHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveMenuHookState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveMenuHookContext = createContext<{
    state: ResponsiveMenuHookState;
    dispatch: React.Dispatch<ResponsiveMenuHookAction>;
} | undefined>(undefined);

const ResponsiveMenuHookReducer = (state: ResponsiveMenuHookState, action: ResponsiveMenuHookAction): ResponsiveMenuHookState => {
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

export const ResponsiveMenuHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveMenuHookReducer, initialState);

    return (
        <ResponsiveMenuHookContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveMenuHookContext.Provider>
    );
};

export const useResponsiveMenuHook = () => {
    const context = useContext(ResponsiveMenuHookContext);
    if (!context) {
        throw new Error('useResponsiveMenuHook must be used within a ResponsiveMenuHookProvider');
    }
    return context;
};