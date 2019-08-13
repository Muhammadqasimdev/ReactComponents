import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartModalWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartModalWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartModalWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartModalWrapperContext = createContext<{
    state: SmartModalWrapperState;
    dispatch: React.Dispatch<SmartModalWrapperAction>;
} | undefined>(undefined);

const SmartModalWrapperReducer = (state: SmartModalWrapperState, action: SmartModalWrapperAction): SmartModalWrapperState => {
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

export const SmartModalWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartModalWrapperReducer, initialState);

    return (
        <SmartModalWrapperContext.Provider value={ state, dispatch }>
            {children}
        </SmartModalWrapperContext.Provider>
    );
};

export const useSmartModalWrapper = () => {
    const context = useContext(SmartModalWrapperContext);
    if (!context) {
        throw new Error('useSmartModalWrapper must be used within a SmartModalWrapperProvider');
    }
    return context;
};