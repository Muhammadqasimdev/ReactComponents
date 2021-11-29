import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicModalContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicModalContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicModalContextState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicModalContextContext = createContext<{
    state: DynamicModalContextState;
    dispatch: React.Dispatch<DynamicModalContextAction>;
} | undefined>(undefined);

const DynamicModalContextReducer = (state: DynamicModalContextState, action: DynamicModalContextAction): DynamicModalContextState => {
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

export const DynamicModalContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicModalContextReducer, initialState);

    return (
        <DynamicModalContextContext.Provider value={ state, dispatch }>
            {children}
        </DynamicModalContextContext.Provider>
    );
};

export const useDynamicModalContext = () => {
    const context = useContext(DynamicModalContextContext);
    if (!context) {
        throw new Error('useDynamicModalContext must be used within a DynamicModalContextProvider');
    }
    return context;
};