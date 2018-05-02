import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicDropdownWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicDropdownWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicDropdownWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicDropdownWrapperContext = createContext<{
    state: DynamicDropdownWrapperState;
    dispatch: React.Dispatch<DynamicDropdownWrapperAction>;
} | undefined>(undefined);

const DynamicDropdownWrapperReducer = (state: DynamicDropdownWrapperState, action: DynamicDropdownWrapperAction): DynamicDropdownWrapperState => {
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

export const DynamicDropdownWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicDropdownWrapperReducer, initialState);

    return (
        <DynamicDropdownWrapperContext.Provider value={ state, dispatch }>
            {children}
        </DynamicDropdownWrapperContext.Provider>
    );
};

export const useDynamicDropdownWrapper = () => {
    const context = useContext(DynamicDropdownWrapperContext);
    if (!context) {
        throw new Error('useDynamicDropdownWrapper must be used within a DynamicDropdownWrapperProvider');
    }
    return context;
};