import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleCarouselProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleCarouselProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleCarouselProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleCarouselProviderContext = createContext<{
    state: FlexibleCarouselProviderState;
    dispatch: React.Dispatch<FlexibleCarouselProviderAction>;
} | undefined>(undefined);

const FlexibleCarouselProviderReducer = (state: FlexibleCarouselProviderState, action: FlexibleCarouselProviderAction): FlexibleCarouselProviderState => {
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

export const FlexibleCarouselProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleCarouselProviderReducer, initialState);

    return (
        <FlexibleCarouselProviderContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleCarouselProviderContext.Provider>
    );
};

export const useFlexibleCarouselProvider = () => {
    const context = useContext(FlexibleCarouselProviderContext);
    if (!context) {
        throw new Error('useFlexibleCarouselProvider must be used within a FlexibleCarouselProviderProvider');
    }
    return context;
};