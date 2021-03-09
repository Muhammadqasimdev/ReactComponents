import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveAccordionProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveAccordionProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveAccordionProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveAccordionProviderContext = createContext<{
    state: ResponsiveAccordionProviderState;
    dispatch: React.Dispatch<ResponsiveAccordionProviderAction>;
} | undefined>(undefined);

const ResponsiveAccordionProviderReducer = (state: ResponsiveAccordionProviderState, action: ResponsiveAccordionProviderAction): ResponsiveAccordionProviderState => {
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

export const ResponsiveAccordionProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveAccordionProviderReducer, initialState);

    return (
        <ResponsiveAccordionProviderContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveAccordionProviderContext.Provider>
    );
};

export const useResponsiveAccordionProvider = () => {
    const context = useContext(ResponsiveAccordionProviderContext);
    if (!context) {
        throw new Error('useResponsiveAccordionProvider must be used within a ResponsiveAccordionProviderProvider');
    }
    return context;
};