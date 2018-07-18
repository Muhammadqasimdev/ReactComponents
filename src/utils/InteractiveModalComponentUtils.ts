import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveCarouselContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveCarouselContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveCarouselContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveCarouselContainerContext = createContext<{
    state: InteractiveCarouselContainerState;
    dispatch: React.Dispatch<InteractiveCarouselContainerAction>;
} | undefined>(undefined);

const InteractiveCarouselContainerReducer = (state: InteractiveCarouselContainerState, action: InteractiveCarouselContainerAction): InteractiveCarouselContainerState => {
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

export const InteractiveCarouselContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveCarouselContainerReducer, initialState);

    return (
        <InteractiveCarouselContainerContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveCarouselContainerContext.Provider>
    );
};

export const useInteractiveCarouselContainer = () => {
    const context = useContext(InteractiveCarouselContainerContext);
    if (!context) {
        throw new Error('useInteractiveCarouselContainer must be used within a InteractiveCarouselContainerProvider');
    }
    return context;
};