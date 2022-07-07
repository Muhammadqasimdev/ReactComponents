import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveTableElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveTableElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveTableElementState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveTableElementContext = createContext<{
    state: ResponsiveTableElementState;
    dispatch: React.Dispatch<ResponsiveTableElementAction>;
} | undefined>(undefined);

const ResponsiveTableElementReducer = (state: ResponsiveTableElementState, action: ResponsiveTableElementAction): ResponsiveTableElementState => {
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

export const ResponsiveTableElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveTableElementReducer, initialState);

    return (
        <ResponsiveTableElementContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveTableElementContext.Provider>
    );
};

export const useResponsiveTableElement = () => {
    const context = useContext(ResponsiveTableElementContext);
    if (!context) {
        throw new Error('useResponsiveTableElement must be used within a ResponsiveTableElementProvider');
    }
    return context;
};