import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveMenuElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveMenuElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveMenuElementState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveMenuElementContext = createContext<{
    state: ResponsiveMenuElementState;
    dispatch: React.Dispatch<ResponsiveMenuElementAction>;
} | undefined>(undefined);

const ResponsiveMenuElementReducer = (state: ResponsiveMenuElementState, action: ResponsiveMenuElementAction): ResponsiveMenuElementState => {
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

export const ResponsiveMenuElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveMenuElementReducer, initialState);

    return (
        <ResponsiveMenuElementContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveMenuElementContext.Provider>
    );
};

export const useResponsiveMenuElement = () => {
    const context = useContext(ResponsiveMenuElementContext);
    if (!context) {
        throw new Error('useResponsiveMenuElement must be used within a ResponsiveMenuElementProvider');
    }
    return context;
};