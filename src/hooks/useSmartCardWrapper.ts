import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleModalViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleModalViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleModalViewState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleModalViewContext = createContext<{
    state: FlexibleModalViewState;
    dispatch: React.Dispatch<FlexibleModalViewAction>;
} | undefined>(undefined);

const FlexibleModalViewReducer = (state: FlexibleModalViewState, action: FlexibleModalViewAction): FlexibleModalViewState => {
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

export const FlexibleModalViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleModalViewReducer, initialState);

    return (
        <FlexibleModalViewContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleModalViewContext.Provider>
    );
};

export const useFlexibleModalView = () => {
    const context = useContext(FlexibleModalViewContext);
    if (!context) {
        throw new Error('useFlexibleModalView must be used within a FlexibleModalViewProvider');
    }
    return context;
};