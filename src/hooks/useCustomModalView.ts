import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleListContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleListContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleListContextState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleListContextContext = createContext<{
    state: FlexibleListContextState;
    dispatch: React.Dispatch<FlexibleListContextAction>;
} | undefined>(undefined);

const FlexibleListContextReducer = (state: FlexibleListContextState, action: FlexibleListContextAction): FlexibleListContextState => {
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

export const FlexibleListContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleListContextReducer, initialState);

    return (
        <FlexibleListContextContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleListContextContext.Provider>
    );
};

export const useFlexibleListContext = () => {
    const context = useContext(FlexibleListContextContext);
    if (!context) {
        throw new Error('useFlexibleListContext must be used within a FlexibleListContextProvider');
    }
    return context;
};