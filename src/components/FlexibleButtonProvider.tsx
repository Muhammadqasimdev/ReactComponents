import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveCardContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveCardContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveCardContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveCardContainerContext = createContext<{
    state: InteractiveCardContainerState;
    dispatch: React.Dispatch<InteractiveCardContainerAction>;
} | undefined>(undefined);

const InteractiveCardContainerReducer = (state: InteractiveCardContainerState, action: InteractiveCardContainerAction): InteractiveCardContainerState => {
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

export const InteractiveCardContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveCardContainerReducer, initialState);

    return (
        <InteractiveCardContainerContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveCardContainerContext.Provider>
    );
};

export const useInteractiveCardContainer = () => {
    const context = useContext(InteractiveCardContainerContext);
    if (!context) {
        throw new Error('useInteractiveCardContainer must be used within a InteractiveCardContainerProvider');
    }
    return context;
};