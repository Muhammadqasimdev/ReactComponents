import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveModalElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveModalElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveModalElementState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveModalElementContext = createContext<{
    state: ResponsiveModalElementState;
    dispatch: React.Dispatch<ResponsiveModalElementAction>;
} | undefined>(undefined);

const ResponsiveModalElementReducer = (state: ResponsiveModalElementState, action: ResponsiveModalElementAction): ResponsiveModalElementState => {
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

export const ResponsiveModalElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveModalElementReducer, initialState);

    return (
        <ResponsiveModalElementContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveModalElementContext.Provider>
    );
};

export const useResponsiveModalElement = () => {
    const context = useContext(ResponsiveModalElementContext);
    if (!context) {
        throw new Error('useResponsiveModalElement must be used within a ResponsiveModalElementProvider');
    }
    return context;
};