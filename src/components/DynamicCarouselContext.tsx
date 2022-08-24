import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicTabsWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicTabsWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicTabsWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicTabsWrapperContext = createContext<{
    state: DynamicTabsWrapperState;
    dispatch: React.Dispatch<DynamicTabsWrapperAction>;
} | undefined>(undefined);

const DynamicTabsWrapperReducer = (state: DynamicTabsWrapperState, action: DynamicTabsWrapperAction): DynamicTabsWrapperState => {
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

export const DynamicTabsWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicTabsWrapperReducer, initialState);

    return (
        <DynamicTabsWrapperContext.Provider value={ state, dispatch }>
            {children}
        </DynamicTabsWrapperContext.Provider>
    );
};

export const useDynamicTabsWrapper = () => {
    const context = useContext(DynamicTabsWrapperContext);
    if (!context) {
        throw new Error('useDynamicTabsWrapper must be used within a DynamicTabsWrapperProvider');
    }
    return context;
};