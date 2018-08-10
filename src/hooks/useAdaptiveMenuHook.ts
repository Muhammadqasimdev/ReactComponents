import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartAccordionViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartAccordionViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartAccordionViewState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartAccordionViewContext = createContext<{
    state: SmartAccordionViewState;
    dispatch: React.Dispatch<SmartAccordionViewAction>;
} | undefined>(undefined);

const SmartAccordionViewReducer = (state: SmartAccordionViewState, action: SmartAccordionViewAction): SmartAccordionViewState => {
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

export const SmartAccordionViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartAccordionViewReducer, initialState);

    return (
        <SmartAccordionViewContext.Provider value={ state, dispatch }>
            {children}
        </SmartAccordionViewContext.Provider>
    );
};

export const useSmartAccordionView = () => {
    const context = useContext(SmartAccordionViewContext);
    if (!context) {
        throw new Error('useSmartAccordionView must be used within a SmartAccordionViewProvider');
    }
    return context;
};