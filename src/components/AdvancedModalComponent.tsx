import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptivePanelHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptivePanelHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptivePanelHookState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptivePanelHookContext = createContext<{
    state: AdaptivePanelHookState;
    dispatch: React.Dispatch<AdaptivePanelHookAction>;
} | undefined>(undefined);

const AdaptivePanelHookReducer = (state: AdaptivePanelHookState, action: AdaptivePanelHookAction): AdaptivePanelHookState => {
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

export const AdaptivePanelHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptivePanelHookReducer, initialState);

    return (
        <AdaptivePanelHookContext.Provider value={ state, dispatch }>
            {children}
        </AdaptivePanelHookContext.Provider>
    );
};

export const useAdaptivePanelHook = () => {
    const context = useContext(AdaptivePanelHookContext);
    if (!context) {
        throw new Error('useAdaptivePanelHook must be used within a AdaptivePanelHookProvider');
    }
    return context;
};