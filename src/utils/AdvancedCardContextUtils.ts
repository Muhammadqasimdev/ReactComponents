import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveTabsContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveTabsContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveTabsContextState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveTabsContextContext = createContext<{
    state: InteractiveTabsContextState;
    dispatch: React.Dispatch<InteractiveTabsContextAction>;
} | undefined>(undefined);

const InteractiveTabsContextReducer = (state: InteractiveTabsContextState, action: InteractiveTabsContextAction): InteractiveTabsContextState => {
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

export const InteractiveTabsContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveTabsContextReducer, initialState);

    return (
        <InteractiveTabsContextContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveTabsContextContext.Provider>
    );
};

export const useInteractiveTabsContext = () => {
    const context = useContext(InteractiveTabsContextContext);
    if (!context) {
        throw new Error('useInteractiveTabsContext must be used within a InteractiveTabsContextProvider');
    }
    return context;
};