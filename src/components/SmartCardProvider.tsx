import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicListElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicListElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicListElementState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicListElementContext = createContext<{
    state: DynamicListElementState;
    dispatch: React.Dispatch<DynamicListElementAction>;
} | undefined>(undefined);

const DynamicListElementReducer = (state: DynamicListElementState, action: DynamicListElementAction): DynamicListElementState => {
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

export const DynamicListElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicListElementReducer, initialState);

    return (
        <DynamicListElementContext.Provider value={ state, dispatch }>
            {children}
        </DynamicListElementContext.Provider>
    );
};

export const useDynamicListElement = () => {
    const context = useContext(DynamicListElementContext);
    if (!context) {
        throw new Error('useDynamicListElement must be used within a DynamicListElementProvider');
    }
    return context;
};