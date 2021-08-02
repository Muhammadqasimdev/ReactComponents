import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveCardElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveCardElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveCardElementState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveCardElementContext = createContext<{
    state: InteractiveCardElementState;
    dispatch: React.Dispatch<InteractiveCardElementAction>;
} | undefined>(undefined);

const InteractiveCardElementReducer = (state: InteractiveCardElementState, action: InteractiveCardElementAction): InteractiveCardElementState => {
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

export const InteractiveCardElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveCardElementReducer, initialState);

    return (
        <InteractiveCardElementContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveCardElementContext.Provider>
    );
};

export const useInteractiveCardElement = () => {
    const context = useContext(InteractiveCardElementContext);
    if (!context) {
        throw new Error('useInteractiveCardElement must be used within a InteractiveCardElementProvider');
    }
    return context;
};