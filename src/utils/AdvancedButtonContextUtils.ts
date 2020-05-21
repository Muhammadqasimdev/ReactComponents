import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartCardWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartCardWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartCardWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartCardWrapperContext = createContext<{
    state: SmartCardWrapperState;
    dispatch: React.Dispatch<SmartCardWrapperAction>;
} | undefined>(undefined);

const SmartCardWrapperReducer = (state: SmartCardWrapperState, action: SmartCardWrapperAction): SmartCardWrapperState => {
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

export const SmartCardWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartCardWrapperReducer, initialState);

    return (
        <SmartCardWrapperContext.Provider value={ state, dispatch }>
            {children}
        </SmartCardWrapperContext.Provider>
    );
};

export const useSmartCardWrapper = () => {
    const context = useContext(SmartCardWrapperContext);
    if (!context) {
        throw new Error('useSmartCardWrapper must be used within a SmartCardWrapperProvider');
    }
    return context;
};