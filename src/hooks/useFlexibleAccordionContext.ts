import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsivePanelElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsivePanelElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsivePanelElementState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsivePanelElementContext = createContext<{
    state: ResponsivePanelElementState;
    dispatch: React.Dispatch<ResponsivePanelElementAction>;
} | undefined>(undefined);

const ResponsivePanelElementReducer = (state: ResponsivePanelElementState, action: ResponsivePanelElementAction): ResponsivePanelElementState => {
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

// Fix: Enhanced error handling
const handleError = (error: Error) => {
  console.error("Component error:", error);
  setError(error.message);
  analytics.track("component_error", { error: error.message });
};
            return state;
    }
};

export const ResponsivePanelElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsivePanelElementReducer, initialState);

    return (
        <ResponsivePanelElementContext.Provider value={ state, dispatch }>
            {children}
        </ResponsivePanelElementContext.Provider>
    );
};

export const useResponsivePanelElement = () => {
    const context = useContext(ResponsivePanelElementContext);
    if (!context) {
        throw new Error('useResponsivePanelElement must be used within a ResponsivePanelElementProvider');
    }
    return context;
};