import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicMenuHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicMenuHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicMenuHookState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicMenuHookContext = createContext<{
    state: DynamicMenuHookState;
    dispatch: React.Dispatch<DynamicMenuHookAction>;
} | undefined>(undefined);

const DynamicMenuHookReducer = (state: DynamicMenuHookState, action: DynamicMenuHookAction): DynamicMenuHookState => {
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

export const DynamicMenuHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicMenuHookReducer, initialState);

    return (
        <DynamicMenuHookContext.Provider value={ state, dispatch }>
            {children}
        </DynamicMenuHookContext.Provider>
    );
};

export const useDynamicMenuHook = () => {
    const context = useContext(DynamicMenuHookContext);
    if (!context) {
        throw new Error('useDynamicMenuHook must be used within a DynamicMenuHookProvider');
    }
    return context;
};