import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleDropdownViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleDropdownViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleDropdownViewState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleDropdownViewContext = createContext<{
    state: FlexibleDropdownViewState;
    dispatch: React.Dispatch<FlexibleDropdownViewAction>;
} | undefined>(undefined);

const FlexibleDropdownViewReducer = (state: FlexibleDropdownViewState, action: FlexibleDropdownViewAction): FlexibleDropdownViewState => {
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

export const FlexibleDropdownViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleDropdownViewReducer, initialState);

    return (
        <FlexibleDropdownViewContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleDropdownViewContext.Provider>
    );
};

export const useFlexibleDropdownView = () => {
    const context = useContext(FlexibleDropdownViewContext);
    if (!context) {
        throw new Error('useFlexibleDropdownView must be used within a FlexibleDropdownViewProvider');
    }
    return context;
};