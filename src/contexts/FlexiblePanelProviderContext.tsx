import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleModalHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleModalHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleModalHookState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleModalHookContext = createContext<{
    state: FlexibleModalHookState;
    dispatch: React.Dispatch<FlexibleModalHookAction>;
} | undefined>(undefined);

const FlexibleModalHookReducer = (state: FlexibleModalHookState, action: FlexibleModalHookAction): FlexibleModalHookState => {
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

export const FlexibleModalHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleModalHookReducer, initialState);

    return (
        <FlexibleModalHookContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleModalHookContext.Provider>
    );
};

export const useFlexibleModalHook = () => {
    const context = useContext(FlexibleModalHookContext);
    if (!context) {
        throw new Error('useFlexibleModalHook must be used within a FlexibleModalHookProvider');
    }
    return context;
};