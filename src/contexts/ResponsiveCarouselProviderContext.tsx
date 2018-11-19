import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleAccordionProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleAccordionProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleAccordionProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleAccordionProviderContext = createContext<{
    state: FlexibleAccordionProviderState;
    dispatch: React.Dispatch<FlexibleAccordionProviderAction>;
} | undefined>(undefined);

const FlexibleAccordionProviderReducer = (state: FlexibleAccordionProviderState, action: FlexibleAccordionProviderAction): FlexibleAccordionProviderState => {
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

export const FlexibleAccordionProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleAccordionProviderReducer, initialState);

    return (
        <FlexibleAccordionProviderContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleAccordionProviderContext.Provider>
    );
};

export const useFlexibleAccordionProvider = () => {
    const context = useContext(FlexibleAccordionProviderContext);
    if (!context) {
        throw new Error('useFlexibleAccordionProvider must be used within a FlexibleAccordionProviderProvider');
    }
    return context;
};