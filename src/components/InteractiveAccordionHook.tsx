import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleListElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleListElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleListElementState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleListElementContext = createContext<{
    state: FlexibleListElementState;
    dispatch: React.Dispatch<FlexibleListElementAction>;
} | undefined>(undefined);

const FlexibleListElementReducer = (state: FlexibleListElementState, action: FlexibleListElementAction): FlexibleListElementState => {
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

export const FlexibleListElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleListElementReducer, initialState);

    return (
        <FlexibleListElementContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleListElementContext.Provider>
    );
};

export const useFlexibleListElement = () => {
    const context = useContext(FlexibleListElementContext);
    if (!context) {
        throw new Error('useFlexibleListElement must be used within a FlexibleListElementProvider');
    }
    return context;
};