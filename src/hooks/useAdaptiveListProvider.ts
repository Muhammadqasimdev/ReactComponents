import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveModalWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveModalWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveModalWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveModalWrapperContext = createContext<{
    state: InteractiveModalWrapperState;
    dispatch: React.Dispatch<InteractiveModalWrapperAction>;
} | undefined>(undefined);

const InteractiveModalWrapperReducer = (state: InteractiveModalWrapperState, action: InteractiveModalWrapperAction): InteractiveModalWrapperState => {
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

export const InteractiveModalWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveModalWrapperReducer, initialState);

    return (
        <InteractiveModalWrapperContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveModalWrapperContext.Provider>
    );
};

export const useInteractiveModalWrapper = () => {
    const context = useContext(InteractiveModalWrapperContext);
    if (!context) {
        throw new Error('useInteractiveModalWrapper must be used within a InteractiveModalWrapperProvider');
    }
    return context;
};