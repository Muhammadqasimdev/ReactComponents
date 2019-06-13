import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveCardWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveCardWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveCardWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveCardWrapperContext = createContext<{
    state: ResponsiveCardWrapperState;
    dispatch: React.Dispatch<ResponsiveCardWrapperAction>;
} | undefined>(undefined);

const ResponsiveCardWrapperReducer = (state: ResponsiveCardWrapperState, action: ResponsiveCardWrapperAction): ResponsiveCardWrapperState => {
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

export const ResponsiveCardWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveCardWrapperReducer, initialState);

    return (
        <ResponsiveCardWrapperContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveCardWrapperContext.Provider>
    );
};

export const useResponsiveCardWrapper = () => {
    const context = useContext(ResponsiveCardWrapperContext);
    if (!context) {
        throw new Error('useResponsiveCardWrapper must be used within a ResponsiveCardWrapperProvider');
    }
    return context;
};