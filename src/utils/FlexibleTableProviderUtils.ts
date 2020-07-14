import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveTabsWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveTabsWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveTabsWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveTabsWrapperContext = createContext<{
    state: ResponsiveTabsWrapperState;
    dispatch: React.Dispatch<ResponsiveTabsWrapperAction>;
} | undefined>(undefined);

const ResponsiveTabsWrapperReducer = (state: ResponsiveTabsWrapperState, action: ResponsiveTabsWrapperAction): ResponsiveTabsWrapperState => {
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

export const ResponsiveTabsWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveTabsWrapperReducer, initialState);

    return (
        <ResponsiveTabsWrapperContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveTabsWrapperContext.Provider>
    );
};

export const useResponsiveTabsWrapper = () => {
    const context = useContext(ResponsiveTabsWrapperContext);
    if (!context) {
        throw new Error('useResponsiveTabsWrapper must be used within a ResponsiveTabsWrapperProvider');
    }
    return context;
};