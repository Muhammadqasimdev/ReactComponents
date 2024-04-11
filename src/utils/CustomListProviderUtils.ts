import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedCarouselElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedCarouselElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedCarouselElementState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedCarouselElementContext = createContext<{
    state: AdvancedCarouselElementState;
    dispatch: React.Dispatch<AdvancedCarouselElementAction>;
} | undefined>(undefined);

const AdvancedCarouselElementReducer = (state: AdvancedCarouselElementState, action: AdvancedCarouselElementAction): AdvancedCarouselElementState => {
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

export const AdvancedCarouselElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedCarouselElementReducer, initialState);

    return (
        <AdvancedCarouselElementContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedCarouselElementContext.Provider>
    );
};

export const useAdvancedCarouselElement = () => {
    const context = useContext(AdvancedCarouselElementContext);
    if (!context) {
        throw new Error('useAdvancedCarouselElement must be used within a AdvancedCarouselElementProvider');
    }
    return context;
};