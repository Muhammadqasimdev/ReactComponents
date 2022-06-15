import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveTableContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveTableContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveTableContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveTableContainerContext = createContext<{
    state: AdaptiveTableContainerState;
    dispatch: React.Dispatch<AdaptiveTableContainerAction>;
} | undefined>(undefined);

const AdaptiveTableContainerReducer = (state: AdaptiveTableContainerState, action: AdaptiveTableContainerAction): AdaptiveTableContainerState => {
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

export const AdaptiveTableContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveTableContainerReducer, initialState);

    return (
        <AdaptiveTableContainerContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveTableContainerContext.Provider>
    );
};

export const useAdaptiveTableContainer = () => {
    const context = useContext(AdaptiveTableContainerContext);
    if (!context) {
        throw new Error('useAdaptiveTableContainer must be used within a AdaptiveTableContainerProvider');
    }
    return context;
};