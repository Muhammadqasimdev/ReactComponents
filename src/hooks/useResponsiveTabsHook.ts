import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomMenuHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomMenuHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomMenuHookState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomMenuHookContext = createContext<{
    state: CustomMenuHookState;
    dispatch: React.Dispatch<CustomMenuHookAction>;
} | undefined>(undefined);

const CustomMenuHookReducer = (state: CustomMenuHookState, action: CustomMenuHookAction): CustomMenuHookState => {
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

export const CustomMenuHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomMenuHookReducer, initialState);

    return (
        <CustomMenuHookContext.Provider value={ state, dispatch }>
            {children}
        </CustomMenuHookContext.Provider>
    );
};

export const useCustomMenuHook = () => {
    const context = useContext(CustomMenuHookContext);
    if (!context) {
        throw new Error('useCustomMenuHook must be used within a CustomMenuHookProvider');
    }
    return context;
};