import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedCardContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedCardContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedCardContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedCardContextContext = createContext<{
    state: AdvancedCardContextState;
    dispatch: React.Dispatch<AdvancedCardContextAction>;
} | undefined>(undefined);

const AdvancedCardContextReducer = (state: AdvancedCardContextState, action: AdvancedCardContextAction): AdvancedCardContextState => {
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

export const AdvancedCardContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedCardContextReducer, initialState);

    return (
        <AdvancedCardContextContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedCardContextContext.Provider>
    );
};

export const useAdvancedCardContext = () => {
    const context = useContext(AdvancedCardContextContext);
    if (!context) {
        throw new Error('useAdvancedCardContext must be used within a AdvancedCardContextProvider');
    }
    return context;
};