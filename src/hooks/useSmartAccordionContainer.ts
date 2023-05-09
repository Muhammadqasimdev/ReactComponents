import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsivePanelContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsivePanelContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsivePanelContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsivePanelContainerContext = createContext<{
    state: ResponsivePanelContainerState;
    dispatch: React.Dispatch<ResponsivePanelContainerAction>;
} | undefined>(undefined);

const ResponsivePanelContainerReducer = (state: ResponsivePanelContainerState, action: ResponsivePanelContainerAction): ResponsivePanelContainerState => {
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

export const ResponsivePanelContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsivePanelContainerReducer, initialState);

    return (
        <ResponsivePanelContainerContext.Provider value={ state, dispatch }>
            {children}
        </ResponsivePanelContainerContext.Provider>
    );
};

export const useResponsivePanelContainer = () => {
    const context = useContext(ResponsivePanelContainerContext);
    if (!context) {
        throw new Error('useResponsivePanelContainer must be used within a ResponsivePanelContainerProvider');
    }
    return context;
};