import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveButtonViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveButtonViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveButtonViewState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveButtonViewContext = createContext<{
    state: InteractiveButtonViewState;
    dispatch: React.Dispatch<InteractiveButtonViewAction>;
} | undefined>(undefined);

const InteractiveButtonViewReducer = (state: InteractiveButtonViewState, action: InteractiveButtonViewAction): InteractiveButtonViewState => {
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

export const InteractiveButtonViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveButtonViewReducer, initialState);

    return (
        <InteractiveButtonViewContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveButtonViewContext.Provider>
    );
};

export const useInteractiveButtonView = () => {
    const context = useContext(InteractiveButtonViewContext);
    if (!context) {
        throw new Error('useInteractiveButtonView must be used within a InteractiveButtonViewProvider');
    }
    return context;
};