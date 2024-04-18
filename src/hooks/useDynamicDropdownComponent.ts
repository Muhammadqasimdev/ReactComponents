import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveModalElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveModalElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveModalElementState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveModalElementContext = createContext<{
    state: AdaptiveModalElementState;
    dispatch: React.Dispatch<AdaptiveModalElementAction>;
} | undefined>(undefined);

const AdaptiveModalElementReducer = (state: AdaptiveModalElementState, action: AdaptiveModalElementAction): AdaptiveModalElementState => {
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

export const AdaptiveModalElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveModalElementReducer, initialState);

    return (
        <AdaptiveModalElementContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveModalElementContext.Provider>
    );
};

export const useAdaptiveModalElement = () => {
    const context = useContext(AdaptiveModalElementContext);
    if (!context) {
        throw new Error('useAdaptiveModalElement must be used within a AdaptiveModalElementProvider');
    }
    return context;
};