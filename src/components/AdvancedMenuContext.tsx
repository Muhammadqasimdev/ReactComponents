import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveModalContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveModalContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveModalContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveModalContainerContext = createContext<{
    state: InteractiveModalContainerState;
    dispatch: React.Dispatch<InteractiveModalContainerAction>;
} | undefined>(undefined);

const InteractiveModalContainerReducer = (state: InteractiveModalContainerState, action: InteractiveModalContainerAction): InteractiveModalContainerState => {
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

export const InteractiveModalContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveModalContainerReducer, initialState);

    return (
        <InteractiveModalContainerContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveModalContainerContext.Provider>
    );
};

export const useInteractiveModalContainer = () => {
    const context = useContext(InteractiveModalContainerContext);
    if (!context) {
        throw new Error('useInteractiveModalContainer must be used within a InteractiveModalContainerProvider');
    }
    return context;
};