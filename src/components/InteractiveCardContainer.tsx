import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicCardContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicCardContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicCardContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicCardContainerContext = createContext<{
    state: DynamicCardContainerState;
    dispatch: React.Dispatch<DynamicCardContainerAction>;
} | undefined>(undefined);

const DynamicCardContainerReducer = (state: DynamicCardContainerState, action: DynamicCardContainerAction): DynamicCardContainerState => {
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

export const DynamicCardContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicCardContainerReducer, initialState);

    return (
        <DynamicCardContainerContext.Provider value={ state, dispatch }>
            {children}
        </DynamicCardContainerContext.Provider>
    );
};

export const useDynamicCardContainer = () => {
    const context = useContext(DynamicCardContainerContext);
    if (!context) {
        throw new Error('useDynamicCardContainer must be used within a DynamicCardContainerProvider');
    }
    return context;
};