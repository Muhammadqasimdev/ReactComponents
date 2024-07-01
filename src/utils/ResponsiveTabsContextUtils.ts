import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveTabsProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveTabsProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveTabsProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveTabsProviderContext = createContext<{
    state: InteractiveTabsProviderState;
    dispatch: React.Dispatch<InteractiveTabsProviderAction>;
} | undefined>(undefined);

const InteractiveTabsProviderReducer = (state: InteractiveTabsProviderState, action: InteractiveTabsProviderAction): InteractiveTabsProviderState => {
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

export const InteractiveTabsProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveTabsProviderReducer, initialState);

    return (
        <InteractiveTabsProviderContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveTabsProviderContext.Provider>
    );
};

export const useInteractiveTabsProvider = () => {
    const context = useContext(InteractiveTabsProviderContext);
    if (!context) {
        throw new Error('useInteractiveTabsProvider must be used within a InteractiveTabsProviderProvider');
    }
    return context;
};