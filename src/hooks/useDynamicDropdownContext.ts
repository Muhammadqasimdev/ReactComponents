import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveButtonProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveButtonProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveButtonProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveButtonProviderContext = createContext<{
    state: InteractiveButtonProviderState;
    dispatch: React.Dispatch<InteractiveButtonProviderAction>;
} | undefined>(undefined);

const InteractiveButtonProviderReducer = (state: InteractiveButtonProviderState, action: InteractiveButtonProviderAction): InteractiveButtonProviderState => {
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

export const InteractiveButtonProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveButtonProviderReducer, initialState);

    return (
        <InteractiveButtonProviderContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveButtonProviderContext.Provider>
    );
};

export const useInteractiveButtonProvider = () => {
    const context = useContext(InteractiveButtonProviderContext);
    if (!context) {
        throw new Error('useInteractiveButtonProvider must be used within a InteractiveButtonProviderProvider');
    }
    return context;
};