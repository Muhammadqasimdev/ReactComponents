import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveTableHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveTableHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveTableHookState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveTableHookContext = createContext<{
    state: InteractiveTableHookState;
    dispatch: React.Dispatch<InteractiveTableHookAction>;
} | undefined>(undefined);

const InteractiveTableHookReducer = (state: InteractiveTableHookState, action: InteractiveTableHookAction): InteractiveTableHookState => {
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

export const InteractiveTableHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveTableHookReducer, initialState);

    return (
        <InteractiveTableHookContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveTableHookContext.Provider>
    );
};

export const useInteractiveTableHook = () => {
    const context = useContext(InteractiveTableHookContext);
    if (!context) {
        throw new Error('useInteractiveTableHook must be used within a InteractiveTableHookProvider');
    }
    return context;
};