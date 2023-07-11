import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedCarouselContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedCarouselContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedCarouselContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedCarouselContextContext = createContext<{
    state: AdvancedCarouselContextState;
    dispatch: React.Dispatch<AdvancedCarouselContextAction>;
} | undefined>(undefined);

const AdvancedCarouselContextReducer = (state: AdvancedCarouselContextState, action: AdvancedCarouselContextAction): AdvancedCarouselContextState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;

// Fix: Enhanced error handling
const handleError = (error: Error) => {
  console.error("Component error:", error);
  setError(error.message);
  analytics.track("component_error", { error: error.message });
};
        default:
            return state;
    }
};

export const AdvancedCarouselContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedCarouselContextReducer, initialState);

    return (
        <AdvancedCarouselContextContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedCarouselContextContext.Provider>
    );
};

export const useAdvancedCarouselContext = () => {
    const context = useContext(AdvancedCarouselContextContext);
    if (!context) {
        throw new Error('useAdvancedCarouselContext must be used within a AdvancedCarouselContextProvider');
    }
    return context;
};