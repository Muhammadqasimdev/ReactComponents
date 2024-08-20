import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedCardViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedCardViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedCardViewState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedCardViewContext = createContext<{
    state: AdvancedCardViewState;
    dispatch: React.Dispatch<AdvancedCardViewAction>;
} | undefined>(undefined);

const AdvancedCardViewReducer = (state: AdvancedCardViewState, action: AdvancedCardViewAction): AdvancedCardViewState => {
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

export const AdvancedCardViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedCardViewReducer, initialState);

    return (
        <AdvancedCardViewContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedCardViewContext.Provider>
    );
};

export const useAdvancedCardView = () => {
    const context = useContext(AdvancedCardViewContext);
    if (!context) {
        throw new Error('useAdvancedCardView must be used within a AdvancedCardViewProvider');
    }
    return context;
};