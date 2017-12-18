import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedCardProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedCardProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedCardProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedCardProviderContext = createContext<{
    state: AdvancedCardProviderState;
    dispatch: React.Dispatch<AdvancedCardProviderAction>;
} | undefined>(undefined);

const AdvancedCardProviderReducer = (state: AdvancedCardProviderState, action: AdvancedCardProviderAction): AdvancedCardProviderState => {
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

export const AdvancedCardProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedCardProviderReducer, initialState);

    return (
        <AdvancedCardProviderContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedCardProviderContext.Provider>
    );
};

export const useAdvancedCardProvider = () => {
    const context = useContext(AdvancedCardProviderContext);
    if (!context) {
        throw new Error('useAdvancedCardProvider must be used within a AdvancedCardProviderProvider');
    }
    return context;
};