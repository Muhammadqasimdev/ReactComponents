import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexiblePanelViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexiblePanelViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexiblePanelViewState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexiblePanelViewContext = createContext<{
    state: FlexiblePanelViewState;
    dispatch: React.Dispatch<FlexiblePanelViewAction>;
} | undefined>(undefined);

const FlexiblePanelViewReducer = (state: FlexiblePanelViewState, action: FlexiblePanelViewAction): FlexiblePanelViewState => {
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

export const FlexiblePanelViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexiblePanelViewReducer, initialState);

    return (
        <FlexiblePanelViewContext.Provider value={ state, dispatch }>
            {children}
        </FlexiblePanelViewContext.Provider>
    );
};

export const useFlexiblePanelView = () => {
    const context = useContext(FlexiblePanelViewContext);
    if (!context) {
        throw new Error('useFlexiblePanelView must be used within a FlexiblePanelViewProvider');
    }
    return context;
};