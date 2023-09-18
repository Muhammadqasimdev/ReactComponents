import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleMenuElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleMenuElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleMenuElementState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleMenuElementContext = createContext<{
    state: FlexibleMenuElementState;
    dispatch: React.Dispatch<FlexibleMenuElementAction>;
} | undefined>(undefined);

const FlexibleMenuElementReducer = (state: FlexibleMenuElementState, action: FlexibleMenuElementAction): FlexibleMenuElementState => {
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

export const FlexibleMenuElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleMenuElementReducer, initialState);

    return (
        <FlexibleMenuElementContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleMenuElementContext.Provider>
    );
};

export const useFlexibleMenuElement = () => {
    const context = useContext(FlexibleMenuElementContext);
    if (!context) {
        throw new Error('useFlexibleMenuElement must be used within a FlexibleMenuElementProvider');
    }
    return context;
};