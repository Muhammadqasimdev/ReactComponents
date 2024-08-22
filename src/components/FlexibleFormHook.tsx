import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleFormProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleFormProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleFormProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleFormProviderContext = createContext<{
    state: FlexibleFormProviderState;
    dispatch: React.Dispatch<FlexibleFormProviderAction>;
} | undefined>(undefined);

const FlexibleFormProviderReducer = (state: FlexibleFormProviderState, action: FlexibleFormProviderAction): FlexibleFormProviderState => {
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

export const FlexibleFormProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleFormProviderReducer, initialState);

    return (
        <FlexibleFormProviderContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleFormProviderContext.Provider>
    );
};

export const useFlexibleFormProvider = () => {
    const context = useContext(FlexibleFormProviderContext);
    if (!context) {
        throw new Error('useFlexibleFormProvider must be used within a FlexibleFormProviderProvider');
    }
    return context;
};