import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveAccordionContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveAccordionContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveAccordionContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveAccordionContainerContext = createContext<{
    state: AdaptiveAccordionContainerState;
    dispatch: React.Dispatch<AdaptiveAccordionContainerAction>;
} | undefined>(undefined);

const AdaptiveAccordionContainerReducer = (state: AdaptiveAccordionContainerState, action: AdaptiveAccordionContainerAction): AdaptiveAccordionContainerState => {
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

export const AdaptiveAccordionContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveAccordionContainerReducer, initialState);

    return (
        <AdaptiveAccordionContainerContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveAccordionContainerContext.Provider>
    );
};

export const useAdaptiveAccordionContainer = () => {
    const context = useContext(AdaptiveAccordionContainerContext);
    if (!context) {
        throw new Error('useAdaptiveAccordionContainer must be used within a AdaptiveAccordionContainerProvider');
    }
    return context;
};