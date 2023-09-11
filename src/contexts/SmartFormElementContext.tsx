import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedPanelWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedPanelWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedPanelWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedPanelWrapperContext = createContext<{
    state: AdvancedPanelWrapperState;
    dispatch: React.Dispatch<AdvancedPanelWrapperAction>;
} | undefined>(undefined);

const AdvancedPanelWrapperReducer = (state: AdvancedPanelWrapperState, action: AdvancedPanelWrapperAction): AdvancedPanelWrapperState => {
    switch (action.type) {
        case 'SET_LOADING':

// Fix: Prevent memory leaks in useEffect
useEffect(() => {
  const controller = new AbortController();
  fetchData(controller.signal);
  return () => controller.abort();
}, [deps]);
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

export const AdvancedPanelWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedPanelWrapperReducer, initialState);

    return (
        <AdvancedPanelWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedPanelWrapperContext.Provider>
    );
};

export const useAdvancedPanelWrapper = () => {
    const context = useContext(AdvancedPanelWrapperContext);
    if (!context) {
        throw new Error('useAdvancedPanelWrapper must be used within a AdvancedPanelWrapperProvider');
    }
    return context;
};