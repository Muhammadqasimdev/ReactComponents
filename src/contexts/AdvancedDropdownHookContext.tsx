import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveCarouselContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveCarouselContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveCarouselContextState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveCarouselContextContext = createContext<{
    state: ResponsiveCarouselContextState;
    dispatch: React.Dispatch<ResponsiveCarouselContextAction>;
} | undefined>(undefined);

const ResponsiveCarouselContextReducer = (state: ResponsiveCarouselContextState, action: ResponsiveCarouselContextAction): ResponsiveCarouselContextState => {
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

export const ResponsiveCarouselContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveCarouselContextReducer, initialState);

    return (
        <ResponsiveCarouselContextContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveCarouselContextContext.Provider>
    );
};

export const useResponsiveCarouselContext = () => {
    const context = useContext(ResponsiveCarouselContextContext);
    if (!context) {
        throw new Error('useResponsiveCarouselContext must be used within a ResponsiveCarouselContextProvider');
    }
    return context;
};