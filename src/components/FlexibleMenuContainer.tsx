import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleFormViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleFormViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleFormViewState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleFormViewContext = createContext<{
    state: FlexibleFormViewState;
    dispatch: React.Dispatch<FlexibleFormViewAction>;
} | undefined>(undefined);

const FlexibleFormViewReducer = (state: FlexibleFormViewState, action: FlexibleFormViewAction): FlexibleFormViewState => {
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

export const FlexibleFormViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleFormViewReducer, initialState);

    return (
        <FlexibleFormViewContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleFormViewContext.Provider>
    );
};

export const useFlexibleFormView = () => {
    const context = useContext(FlexibleFormViewContext);
    if (!context) {
        throw new Error('useFlexibleFormView must be used within a FlexibleFormViewProvider');
    }
    return context;
};