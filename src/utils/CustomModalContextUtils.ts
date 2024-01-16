import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedAccordionViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedAccordionViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedAccordionViewState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedAccordionViewContext = createContext<{
    state: AdvancedAccordionViewState;
    dispatch: React.Dispatch<AdvancedAccordionViewAction>;
} | undefined>(undefined);

const AdvancedAccordionViewReducer = (state: AdvancedAccordionViewState, action: AdvancedAccordionViewAction): AdvancedAccordionViewState => {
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

export const AdvancedAccordionViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedAccordionViewReducer, initialState);

    return (
        <AdvancedAccordionViewContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedAccordionViewContext.Provider>
    );
};

export const useAdvancedAccordionView = () => {
    const context = useContext(AdvancedAccordionViewContext);
    if (!context) {
        throw new Error('useAdvancedAccordionView must be used within a AdvancedAccordionViewProvider');
    }
    return context;
};