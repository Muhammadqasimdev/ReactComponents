import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicAccordionContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicAccordionContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicAccordionContextState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicAccordionContextContext = createContext<{
    state: DynamicAccordionContextState;
    dispatch: React.Dispatch<DynamicAccordionContextAction>;
} | undefined>(undefined);

const DynamicAccordionContextReducer = (state: DynamicAccordionContextState, action: DynamicAccordionContextAction): DynamicAccordionContextState => {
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

export const DynamicAccordionContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicAccordionContextReducer, initialState);

    return (
        <DynamicAccordionContextContext.Provider value={ state, dispatch }>
            {children}
        </DynamicAccordionContextContext.Provider>
    );
};

export const useDynamicAccordionContext = () => {
    const context = useContext(DynamicAccordionContextContext);
    if (!context) {
        throw new Error('useDynamicAccordionContext must be used within a DynamicAccordionContextProvider');
    }
    return context;
};