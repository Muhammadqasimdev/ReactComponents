import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveDropdownViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveDropdownViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveDropdownViewState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveDropdownViewContext = createContext<{
    state: ResponsiveDropdownViewState;
    dispatch: React.Dispatch<ResponsiveDropdownViewAction>;
} | undefined>(undefined);

const ResponsiveDropdownViewReducer = (state: ResponsiveDropdownViewState, action: ResponsiveDropdownViewAction): ResponsiveDropdownViewState => {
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

export const ResponsiveDropdownViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveDropdownViewReducer, initialState);

    return (
        <ResponsiveDropdownViewContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveDropdownViewContext.Provider>
    );
};

export const useResponsiveDropdownView = () => {
    const context = useContext(ResponsiveDropdownViewContext);
    if (!context) {
        throw new Error('useResponsiveDropdownView must be used within a ResponsiveDropdownViewProvider');
    }
    return context;
};