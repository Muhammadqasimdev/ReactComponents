import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptivePanelProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptivePanelProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptivePanelProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptivePanelProviderContext = createContext<{
    state: AdaptivePanelProviderState;
    dispatch: React.Dispatch<AdaptivePanelProviderAction>;
} | undefined>(undefined);

const AdaptivePanelProviderReducer = (state: AdaptivePanelProviderState, action: AdaptivePanelProviderAction): AdaptivePanelProviderState => {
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

export const AdaptivePanelProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptivePanelProviderReducer, initialState);

    return (
        <AdaptivePanelProviderContext.Provider value={ state, dispatch }>
            {children}
        </AdaptivePanelProviderContext.Provider>
    );
};

export const useAdaptivePanelProvider = () => {
    const context = useContext(AdaptivePanelProviderContext);
    if (!context) {
        throw new Error('useAdaptivePanelProvider must be used within a AdaptivePanelProviderProvider');
    }
    return context;
};