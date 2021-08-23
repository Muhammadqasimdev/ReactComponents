import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedAccordionContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedAccordionContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedAccordionContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedAccordionContextContext = createContext<{
    state: AdvancedAccordionContextState;
    dispatch: React.Dispatch<AdvancedAccordionContextAction>;
} | undefined>(undefined);

const AdvancedAccordionContextReducer = (state: AdvancedAccordionContextState, action: AdvancedAccordionContextAction): AdvancedAccordionContextState => {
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

export const AdvancedAccordionContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedAccordionContextReducer, initialState);

    return (
        <AdvancedAccordionContextContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedAccordionContextContext.Provider>
    );
};

export const useAdvancedAccordionContext = () => {
    const context = useContext(AdvancedAccordionContextContext);
    if (!context) {
        throw new Error('useAdvancedAccordionContext must be used within a AdvancedAccordionContextProvider');
    }
    return context;
};