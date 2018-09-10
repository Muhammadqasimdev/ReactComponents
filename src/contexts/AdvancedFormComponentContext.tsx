import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartMenuElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartMenuElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartMenuElementState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartMenuElementContext = createContext<{
    state: SmartMenuElementState;
    dispatch: React.Dispatch<SmartMenuElementAction>;
} | undefined>(undefined);

const SmartMenuElementReducer = (state: SmartMenuElementState, action: SmartMenuElementAction): SmartMenuElementState => {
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

export const SmartMenuElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartMenuElementReducer, initialState);

    return (
        <SmartMenuElementContext.Provider value={ state, dispatch }>
            {children}
        </SmartMenuElementContext.Provider>
    );
};

export const useSmartMenuElement = () => {
    const context = useContext(SmartMenuElementContext);
    if (!context) {
        throw new Error('useSmartMenuElement must be used within a SmartMenuElementProvider');
    }
    return context;
};