import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveFormWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveFormWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveFormWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveFormWrapperContext = createContext<{
    state: AdaptiveFormWrapperState;
    dispatch: React.Dispatch<AdaptiveFormWrapperAction>;
} | undefined>(undefined);

const AdaptiveFormWrapperReducer = (state: AdaptiveFormWrapperState, action: AdaptiveFormWrapperAction): AdaptiveFormWrapperState => {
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

export const AdaptiveFormWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveFormWrapperReducer, initialState);

    return (
        <AdaptiveFormWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveFormWrapperContext.Provider>
    );
};

export const useAdaptiveFormWrapper = () => {
    const context = useContext(AdaptiveFormWrapperContext);
    if (!context) {
        throw new Error('useAdaptiveFormWrapper must be used within a AdaptiveFormWrapperProvider');
    }
    return context;
};