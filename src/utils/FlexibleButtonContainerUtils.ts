import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedListViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedListViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedListViewState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedListViewContext = createContext<{
    state: AdvancedListViewState;
    dispatch: React.Dispatch<AdvancedListViewAction>;
} | undefined>(undefined);

const AdvancedListViewReducer = (state: AdvancedListViewState, action: AdvancedListViewAction): AdvancedListViewState => {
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

export const AdvancedListViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedListViewReducer, initialState);

    return (
        <AdvancedListViewContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedListViewContext.Provider>
    );
};

export const useAdvancedListView = () => {
    const context = useContext(AdvancedListViewContext);
    if (!context) {
        throw new Error('useAdvancedListView must be used within a AdvancedListViewProvider');
    }
    return context;
};