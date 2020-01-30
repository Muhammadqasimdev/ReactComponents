import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartFormWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartFormWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartFormWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartFormWrapperContext = createContext<{
    state: SmartFormWrapperState;
    dispatch: React.Dispatch<SmartFormWrapperAction>;
} | undefined>(undefined);

const SmartFormWrapperReducer = (state: SmartFormWrapperState, action: SmartFormWrapperAction): SmartFormWrapperState => {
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

export const SmartFormWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartFormWrapperReducer, initialState);

    return (
        <SmartFormWrapperContext.Provider value={ state, dispatch }>
            {children}
        </SmartFormWrapperContext.Provider>
    );
};

export const useSmartFormWrapper = () => {
    const context = useContext(SmartFormWrapperContext);
    if (!context) {
        throw new Error('useSmartFormWrapper must be used within a SmartFormWrapperProvider');
    }
    return context;
};