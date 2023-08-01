import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomAccordionHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomAccordionHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomAccordionHookState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomAccordionHookContext = createContext<{
    state: CustomAccordionHookState;
    dispatch: React.Dispatch<CustomAccordionHookAction>;
} | undefined>(undefined);

const CustomAccordionHookReducer = (state: CustomAccordionHookState, action: CustomAccordionHookAction): CustomAccordionHookState => {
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

export const CustomAccordionHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomAccordionHookReducer, initialState);

    return (
        <CustomAccordionHookContext.Provider value={ state, dispatch }>
            {children}
        </CustomAccordionHookContext.Provider>
    );
};

export const useCustomAccordionHook = () => {
    const context = useContext(CustomAccordionHookContext);
    if (!context) {
        throw new Error('useCustomAccordionHook must be used within a CustomAccordionHookProvider');
    }
    return context;
};