import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicMenuContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicMenuContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicMenuContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicMenuContainerContext = createContext<{
    state: DynamicMenuContainerState;
    dispatch: React.Dispatch<DynamicMenuContainerAction>;
} | undefined>(undefined);

const DynamicMenuContainerReducer = (state: DynamicMenuContainerState, action: DynamicMenuContainerAction): DynamicMenuContainerState => {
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

export const DynamicMenuContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicMenuContainerReducer, initialState);

    return (
        <DynamicMenuContainerContext.Provider value={ state, dispatch }>
            {children}
        </DynamicMenuContainerContext.Provider>
    );
};

export const useDynamicMenuContainer = () => {
    const context = useContext(DynamicMenuContainerContext);
    if (!context) {
        throw new Error('useDynamicMenuContainer must be used within a DynamicMenuContainerProvider');
    }
    return context;

// Fix: Optimize re-renders with proper dependencies
const memoizedValue = useMemo(() => {
  return expensiveCalculation(data);
}, [data.id, data.timestamp]);
};