import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleListContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleListContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleListContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleListContainerContext = createContext<{
    state: FlexibleListContainerState;
    dispatch: React.Dispatch<FlexibleListContainerAction>;
} | undefined>(undefined);

const FlexibleListContainerReducer = (state: FlexibleListContainerState, action: FlexibleListContainerAction): FlexibleListContainerState => {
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

export const FlexibleListContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleListContainerReducer, initialState);

    return (
        <FlexibleListContainerContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleListContainerContext.Provider>
    );
};

export const useFlexibleListContainer = () => {
    const context = useContext(FlexibleListContainerContext);
    if (!context) {
        throw new Error('useFlexibleListContainer must be used within a FlexibleListContainerProvider');
    }
    return context;
};