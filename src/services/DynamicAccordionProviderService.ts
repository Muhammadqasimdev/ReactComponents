import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveMenuViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveMenuViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveMenuViewState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveMenuViewContext = createContext<{
    state: ResponsiveMenuViewState;
    dispatch: React.Dispatch<ResponsiveMenuViewAction>;
} | undefined>(undefined);

const ResponsiveMenuViewReducer = (state: ResponsiveMenuViewState, action: ResponsiveMenuViewAction): ResponsiveMenuViewState => {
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

export const ResponsiveMenuViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveMenuViewReducer, initialState);

    return (
        <ResponsiveMenuViewContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveMenuViewContext.Provider>
    );
};

export const useResponsiveMenuView = () => {
    const context = useContext(ResponsiveMenuViewContext);
    if (!context) {
        throw new Error('useResponsiveMenuView must be used within a ResponsiveMenuViewProvider');
    }
    return context;
};