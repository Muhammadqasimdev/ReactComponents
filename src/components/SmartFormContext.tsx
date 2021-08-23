import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartButtonWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartButtonWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartButtonWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartButtonWrapperContext = createContext<{
    state: SmartButtonWrapperState;
    dispatch: React.Dispatch<SmartButtonWrapperAction>;
} | undefined>(undefined);

const SmartButtonWrapperReducer = (state: SmartButtonWrapperState, action: SmartButtonWrapperAction): SmartButtonWrapperState => {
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

export const SmartButtonWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartButtonWrapperReducer, initialState);

    return (
        <SmartButtonWrapperContext.Provider value={ state, dispatch }>
            {children}
        </SmartButtonWrapperContext.Provider>
    );
};

export const useSmartButtonWrapper = () => {
    const context = useContext(SmartButtonWrapperContext);
    if (!context) {
        throw new Error('useSmartButtonWrapper must be used within a SmartButtonWrapperProvider');
    }
    return context;
};