import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveDropdownContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveDropdownContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveDropdownContextState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveDropdownContextContext = createContext<{
    state: ResponsiveDropdownContextState;
    dispatch: React.Dispatch<ResponsiveDropdownContextAction>;
} | undefined>(undefined);

const ResponsiveDropdownContextReducer = (state: ResponsiveDropdownContextState, action: ResponsiveDropdownContextAction): ResponsiveDropdownContextState => {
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

export const ResponsiveDropdownContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveDropdownContextReducer, initialState);

    return (
        <ResponsiveDropdownContextContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveDropdownContextContext.Provider>
    );
};

export const useResponsiveDropdownContext = () => {
    const context = useContext(ResponsiveDropdownContextContext);
    if (!context) {
        throw new Error('useResponsiveDropdownContext must be used within a ResponsiveDropdownContextProvider');
    }
    return context;
};