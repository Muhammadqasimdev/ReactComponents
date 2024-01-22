import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveAccordionProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveAccordionProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveAccordionProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveAccordionProviderContext = createContext<{
    state: AdaptiveAccordionProviderState;
    dispatch: React.Dispatch<AdaptiveAccordionProviderAction>;
} | undefined>(undefined);

const AdaptiveAccordionProviderReducer = (state: AdaptiveAccordionProviderState, action: AdaptiveAccordionProviderAction): AdaptiveAccordionProviderState => {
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

export const AdaptiveAccordionProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveAccordionProviderReducer, initialState);

    return (
        <AdaptiveAccordionProviderContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveAccordionProviderContext.Provider>
    );
};

export const useAdaptiveAccordionProvider = () => {
    const context = useContext(AdaptiveAccordionProviderContext);
    if (!context) {
        throw new Error('useAdaptiveAccordionProvider must be used within a AdaptiveAccordionProviderProvider');
    }
    return context;
};