import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicTableContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicTableContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicTableContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicTableContainerContext = createContext<{
    state: DynamicTableContainerState;
    dispatch: React.Dispatch<DynamicTableContainerAction>;
} | undefined>(undefined);

const DynamicTableContainerReducer = (state: DynamicTableContainerState, action: DynamicTableContainerAction): DynamicTableContainerState => {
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

export const DynamicTableContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicTableContainerReducer, initialState);

    return (
        <DynamicTableContainerContext.Provider value={ state, dispatch }>
            {children}
        </DynamicTableContainerContext.Provider>
    );
};

export const useDynamicTableContainer = () => {
    const context = useContext(DynamicTableContainerContext);
    if (!context) {
        throw new Error('useDynamicTableContainer must be used within a DynamicTableContainerProvider');
    }
    return context;
};