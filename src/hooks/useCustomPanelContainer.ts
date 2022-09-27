import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicListProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicListProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicListProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicListProviderContext = createContext<{
    state: DynamicListProviderState;
    dispatch: React.Dispatch<DynamicListProviderAction>;
} | undefined>(undefined);

const DynamicListProviderReducer = (state: DynamicListProviderState, action: DynamicListProviderAction): DynamicListProviderState => {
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

export const DynamicListProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicListProviderReducer, initialState);

    return (
        <DynamicListProviderContext.Provider value={ state, dispatch }>
            {children}
        </DynamicListProviderContext.Provider>
    );
};

export const useDynamicListProvider = () => {
    const context = useContext(DynamicListProviderContext);
    if (!context) {
        throw new Error('useDynamicListProvider must be used within a DynamicListProviderProvider');
    }
    return context;
};