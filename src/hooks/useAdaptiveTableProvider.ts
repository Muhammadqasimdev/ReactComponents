import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomListViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomListViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomListViewState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomListViewContext = createContext<{
    state: CustomListViewState;
    dispatch: React.Dispatch<CustomListViewAction>;
} | undefined>(undefined);

const CustomListViewReducer = (state: CustomListViewState, action: CustomListViewAction): CustomListViewState => {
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

export const CustomListViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomListViewReducer, initialState);

    return (
        <CustomListViewContext.Provider value={ state, dispatch }>
            {children}
        </CustomListViewContext.Provider>
    );
};

export const useCustomListView = () => {
    const context = useContext(CustomListViewContext);
    if (!context) {
        throw new Error('useCustomListView must be used within a CustomListViewProvider');
    }
    return context;
};