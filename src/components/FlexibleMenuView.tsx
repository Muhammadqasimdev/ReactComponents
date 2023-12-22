import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveListHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveListHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveListHookState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveListHookContext = createContext<{
    state: AdaptiveListHookState;
    dispatch: React.Dispatch<AdaptiveListHookAction>;
} | undefined>(undefined);

const AdaptiveListHookReducer = (state: AdaptiveListHookState, action: AdaptiveListHookAction): AdaptiveListHookState => {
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

export const AdaptiveListHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveListHookReducer, initialState);

    return (
        <AdaptiveListHookContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveListHookContext.Provider>
    );
};

export const useAdaptiveListHook = () => {
    const context = useContext(AdaptiveListHookContext);
    if (!context) {
        throw new Error('useAdaptiveListHook must be used within a AdaptiveListHookProvider');
    }
    return context;
};