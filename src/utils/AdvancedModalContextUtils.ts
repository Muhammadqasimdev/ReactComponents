import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicButtonProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicButtonProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicButtonProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicButtonProviderContext = createContext<{
    state: DynamicButtonProviderState;
    dispatch: React.Dispatch<DynamicButtonProviderAction>;
} | undefined>(undefined);

const DynamicButtonProviderReducer = (state: DynamicButtonProviderState, action: DynamicButtonProviderAction): DynamicButtonProviderState => {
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

export const DynamicButtonProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicButtonProviderReducer, initialState);

    return (
        <DynamicButtonProviderContext.Provider value={ state, dispatch }>
            {children}
        </DynamicButtonProviderContext.Provider>
    );
};

export const useDynamicButtonProvider = () => {
    const context = useContext(DynamicButtonProviderContext);
    if (!context) {
        throw new Error('useDynamicButtonProvider must be used within a DynamicButtonProviderProvider');
    }
    return context;
};