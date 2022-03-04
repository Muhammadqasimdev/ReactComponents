import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveModalHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveModalHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveModalHookState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveModalHookContext = createContext<{
    state: ResponsiveModalHookState;
    dispatch: React.Dispatch<ResponsiveModalHookAction>;
} | undefined>(undefined);

const ResponsiveModalHookReducer = (state: ResponsiveModalHookState, action: ResponsiveModalHookAction): ResponsiveModalHookState => {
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

export const ResponsiveModalHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveModalHookReducer, initialState);

    return (
        <ResponsiveModalHookContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveModalHookContext.Provider>
    );
};

export const useResponsiveModalHook = () => {
    const context = useContext(ResponsiveModalHookContext);
    if (!context) {
        throw new Error('useResponsiveModalHook must be used within a ResponsiveModalHookProvider');
    }
    return context;
};