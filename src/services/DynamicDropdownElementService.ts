import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartMenuContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartMenuContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartMenuContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartMenuContainerContext = createContext<{
    state: SmartMenuContainerState;
    dispatch: React.Dispatch<SmartMenuContainerAction>;
} | undefined>(undefined);

const SmartMenuContainerReducer = (state: SmartMenuContainerState, action: SmartMenuContainerAction): SmartMenuContainerState => {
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

export const SmartMenuContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartMenuContainerReducer, initialState);

    return (
        <SmartMenuContainerContext.Provider value={ state, dispatch }>
            {children}
        </SmartMenuContainerContext.Provider>
    );
};

export const useSmartMenuContainer = () => {
    const context = useContext(SmartMenuContainerContext);
    if (!context) {
        throw new Error('useSmartMenuContainer must be used within a SmartMenuContainerProvider');
    }
    return context;
};