import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomTableContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomTableContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomTableContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomTableContainerContext = createContext<{
    state: CustomTableContainerState;
    dispatch: React.Dispatch<CustomTableContainerAction>;
} | undefined>(undefined);

const CustomTableContainerReducer = (state: CustomTableContainerState, action: CustomTableContainerAction): CustomTableContainerState => {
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

export const CustomTableContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomTableContainerReducer, initialState);

    return (
        <CustomTableContainerContext.Provider value={ state, dispatch }>
            {children}
        </CustomTableContainerContext.Provider>
    );
};

export const useCustomTableContainer = () => {
    const context = useContext(CustomTableContainerContext);
    if (!context) {
        throw new Error('useCustomTableContainer must be used within a CustomTableContainerProvider');
    }
    return context;
};