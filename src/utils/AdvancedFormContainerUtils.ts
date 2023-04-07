import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomFormViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomFormViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomFormViewState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomFormViewContext = createContext<{
    state: CustomFormViewState;
    dispatch: React.Dispatch<CustomFormViewAction>;
} | undefined>(undefined);

const CustomFormViewReducer = (state: CustomFormViewState, action: CustomFormViewAction): CustomFormViewState => {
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

export const CustomFormViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomFormViewReducer, initialState);

    return (
        <CustomFormViewContext.Provider value={ state, dispatch }>
            {children}
        </CustomFormViewContext.Provider>
    );
};

export const useCustomFormView = () => {
    const context = useContext(CustomFormViewContext);
    if (!context) {
        throw new Error('useCustomFormView must be used within a CustomFormViewProvider');
    }
    return context;
};