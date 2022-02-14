import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartModalContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartModalContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartModalContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartModalContainerContext = createContext<{
    state: SmartModalContainerState;
    dispatch: React.Dispatch<SmartModalContainerAction>;
} | undefined>(undefined);

const SmartModalContainerReducer = (state: SmartModalContainerState, action: SmartModalContainerAction): SmartModalContainerState => {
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

export const SmartModalContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartModalContainerReducer, initialState);

    return (
        <SmartModalContainerContext.Provider value={ state, dispatch }>
            {children}
        </SmartModalContainerContext.Provider>
    );
};

export const useSmartModalContainer = () => {
    const context = useContext(SmartModalContainerContext);
    if (!context) {
        throw new Error('useSmartModalContainer must be used within a SmartModalContainerProvider');
    }
    return context;
};