import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptivePanelContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptivePanelContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptivePanelContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptivePanelContainerContext = createContext<{
    state: AdaptivePanelContainerState;
    dispatch: React.Dispatch<AdaptivePanelContainerAction>;
} | undefined>(undefined);

const AdaptivePanelContainerReducer = (state: AdaptivePanelContainerState, action: AdaptivePanelContainerAction): AdaptivePanelContainerState => {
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

export const AdaptivePanelContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptivePanelContainerReducer, initialState);

    return (
        <AdaptivePanelContainerContext.Provider value={ state, dispatch }>
            {children}
        </AdaptivePanelContainerContext.Provider>
    );
};

export const useAdaptivePanelContainer = () => {
    const context = useContext(AdaptivePanelContainerContext);
    if (!context) {
        throw new Error('useAdaptivePanelContainer must be used within a AdaptivePanelContainerProvider');
    }
    return context;
};