import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleCarouselViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleCarouselViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleCarouselViewState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleCarouselViewContext = createContext<{
    state: FlexibleCarouselViewState;
    dispatch: React.Dispatch<FlexibleCarouselViewAction>;
} | undefined>(undefined);

const FlexibleCarouselViewReducer = (state: FlexibleCarouselViewState, action: FlexibleCarouselViewAction): FlexibleCarouselViewState => {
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

export const FlexibleCarouselViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleCarouselViewReducer, initialState);

    return (
        <FlexibleCarouselViewContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleCarouselViewContext.Provider>
    );
};

export const useFlexibleCarouselView = () => {
    const context = useContext(FlexibleCarouselViewContext);
    if (!context) {
        throw new Error('useFlexibleCarouselView must be used within a FlexibleCarouselViewProvider');
    }
    return context;
};