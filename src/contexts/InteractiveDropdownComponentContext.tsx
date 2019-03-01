import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveButtonContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveButtonContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveButtonContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveButtonContextContext = createContext<{
    state: AdaptiveButtonContextState;
    dispatch: React.Dispatch<AdaptiveButtonContextAction>;
} | undefined>(undefined);

const AdaptiveButtonContextReducer = (state: AdaptiveButtonContextState, action: AdaptiveButtonContextAction): AdaptiveButtonContextState => {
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

export const AdaptiveButtonContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveButtonContextReducer, initialState);

    return (
        <AdaptiveButtonContextContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveButtonContextContext.Provider>
    );
};

export const useAdaptiveButtonContext = () => {
    const context = useContext(AdaptiveButtonContextContext);
    if (!context) {
        throw new Error('useAdaptiveButtonContext must be used within a AdaptiveButtonContextProvider');
    }
    return context;
};