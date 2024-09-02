import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicTabsHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicTabsHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicTabsHookState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicTabsHookContext = createContext<{
    state: DynamicTabsHookState;
    dispatch: React.Dispatch<DynamicTabsHookAction>;
} | undefined>(undefined);

const DynamicTabsHookReducer = (state: DynamicTabsHookState, action: DynamicTabsHookAction): DynamicTabsHookState => {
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

export const DynamicTabsHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicTabsHookReducer, initialState);

    return (
        <DynamicTabsHookContext.Provider value={ state, dispatch }>
            {children}
        </DynamicTabsHookContext.Provider>
    );
};

export const useDynamicTabsHook = () => {
    const context = useContext(DynamicTabsHookContext);
    if (!context) {
        throw new Error('useDynamicTabsHook must be used within a DynamicTabsHookProvider');
    }
    return context;
};