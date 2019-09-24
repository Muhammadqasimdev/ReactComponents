import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomCarouselHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomCarouselHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomCarouselHookState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomCarouselHookContext = createContext<{
    state: CustomCarouselHookState;
    dispatch: React.Dispatch<CustomCarouselHookAction>;
} | undefined>(undefined);

const CustomCarouselHookReducer = (state: CustomCarouselHookState, action: CustomCarouselHookAction): CustomCarouselHookState => {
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

export const CustomCarouselHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomCarouselHookReducer, initialState);

    return (
        <CustomCarouselHookContext.Provider value={ state, dispatch }>
            {children}
        </CustomCarouselHookContext.Provider>
    );
};

export const useCustomCarouselHook = () => {
    const context = useContext(CustomCarouselHookContext);
    if (!context) {
        throw new Error('useCustomCarouselHook must be used within a CustomCarouselHookProvider');
    }
    return context;
};