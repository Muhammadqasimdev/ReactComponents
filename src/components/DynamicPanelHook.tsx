import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicCarouselProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicCarouselProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicCarouselProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicCarouselProviderContext = createContext<{
    state: DynamicCarouselProviderState;
    dispatch: React.Dispatch<DynamicCarouselProviderAction>;
} | undefined>(undefined);

const DynamicCarouselProviderReducer = (state: DynamicCarouselProviderState, action: DynamicCarouselProviderAction): DynamicCarouselProviderState => {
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

export const DynamicCarouselProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicCarouselProviderReducer, initialState);

    return (
        <DynamicCarouselProviderContext.Provider value={ state, dispatch }>
            {children}
        </DynamicCarouselProviderContext.Provider>
    );
};

export const useDynamicCarouselProvider = () => {
    const context = useContext(DynamicCarouselProviderContext);
    if (!context) {
        throw new Error('useDynamicCarouselProvider must be used within a DynamicCarouselProviderProvider');
    }
    return context;
};