import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedFormWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedFormWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedFormWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedFormWrapperContext = createContext<{
    state: AdvancedFormWrapperState;
    dispatch: React.Dispatch<AdvancedFormWrapperAction>;
} | undefined>(undefined);

const AdvancedFormWrapperReducer = (state: AdvancedFormWrapperState, action: AdvancedFormWrapperAction): AdvancedFormWrapperState => {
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

export const AdvancedFormWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedFormWrapperReducer, initialState);

    return (
        <AdvancedFormWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedFormWrapperContext.Provider>
    );
};

export const useAdvancedFormWrapper = () => {
    const context = useContext(AdvancedFormWrapperContext);
    if (!context) {
        throw new Error('useAdvancedFormWrapper must be used within a AdvancedFormWrapperProvider');
    }
    return context;
};