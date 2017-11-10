import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomListContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomListContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomListContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomListContainerContext = createContext<{
    state: CustomListContainerState;
    dispatch: React.Dispatch<CustomListContainerAction>;
} | undefined>(undefined);

const CustomListContainerReducer = (state: CustomListContainerState, action: CustomListContainerAction): CustomListContainerState => {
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

export const CustomListContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomListContainerReducer, initialState);

    return (
        <CustomListContainerContext.Provider value={ state, dispatch }>
            {children}
        </CustomListContainerContext.Provider>
    );
};

export const useCustomListContainer = () => {
    const context = useContext(CustomListContainerContext);
    if (!context) {
        throw new Error('useCustomListContainer must be used within a CustomListContainerProvider');
    }
    return context;
};