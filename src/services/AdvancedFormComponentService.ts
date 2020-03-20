import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicListWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicListWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicListWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicListWrapperContext = createContext<{
    state: DynamicListWrapperState;
    dispatch: React.Dispatch<DynamicListWrapperAction>;
} | undefined>(undefined);

const DynamicListWrapperReducer = (state: DynamicListWrapperState, action: DynamicListWrapperAction): DynamicListWrapperState => {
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

export const DynamicListWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicListWrapperReducer, initialState);

    return (
        <DynamicListWrapperContext.Provider value={ state, dispatch }>
            {children}
        </DynamicListWrapperContext.Provider>
    );
};

export const useDynamicListWrapper = () => {
    const context = useContext(DynamicListWrapperContext);
    if (!context) {
        throw new Error('useDynamicListWrapper must be used within a DynamicListWrapperProvider');
    }
    return context;
};