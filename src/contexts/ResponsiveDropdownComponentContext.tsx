import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomListElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomListElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomListElementState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomListElementContext = createContext<{
    state: CustomListElementState;
    dispatch: React.Dispatch<CustomListElementAction>;
} | undefined>(undefined);

const CustomListElementReducer = (state: CustomListElementState, action: CustomListElementAction): CustomListElementState => {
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

export const CustomListElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomListElementReducer, initialState);

    return (
        <CustomListElementContext.Provider value={ state, dispatch }>
            {children}
        </CustomListElementContext.Provider>
    );
};

export const useCustomListElement = () => {
    const context = useContext(CustomListElementContext);
    if (!context) {
        throw new Error('useCustomListElement must be used within a CustomListElementProvider');
    }
    return context;
};