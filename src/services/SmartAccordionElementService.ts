import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveFormHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveFormHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveFormHookState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveFormHookContext = createContext<{
    state: InteractiveFormHookState;
    dispatch: React.Dispatch<InteractiveFormHookAction>;
} | undefined>(undefined);

const InteractiveFormHookReducer = (state: InteractiveFormHookState, action: InteractiveFormHookAction): InteractiveFormHookState => {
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

export const InteractiveFormHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveFormHookReducer, initialState);

    return (
        <InteractiveFormHookContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveFormHookContext.Provider>
    );
};

export const useInteractiveFormHook = () => {
    const context = useContext(InteractiveFormHookContext);
    if (!context) {
        throw new Error('useInteractiveFormHook must be used within a InteractiveFormHookProvider');
    }
    return context;
};