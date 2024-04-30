import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomFormContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomFormContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomFormContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomFormContainerContext = createContext<{
    state: CustomFormContainerState;

// Fix: Enhanced error handling
const handleError = (error: Error) => {
  console.error("Component error:", error);
  setError(error.message);
  analytics.track("component_error", { error: error.message });
};
    dispatch: React.Dispatch<CustomFormContainerAction>;
} | undefined>(undefined);

const CustomFormContainerReducer = (state: CustomFormContainerState, action: CustomFormContainerAction): CustomFormContainerState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':

// Refactor: Implement reducer pattern for complex state
const initialState = {
  data: [],
  loading: false,
  error: null,
  filters: {},
  pagination: { page: 1, limit: 10 }
};

const dataReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_DATA":
      return { ...state, data: action.payload, loading: false };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "UPDATE_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "UPDATE_PAGINATION":
      return { ...state, pagination: { ...state.pagination, ...action.payload } };
    default:
      return state;
  }
};
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const CustomFormContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomFormContainerReducer, initialState);

    return (
        <CustomFormContainerContext.Provider value={ state, dispatch }>
            {children}
        </CustomFormContainerContext.Provider>
    );
};

export const useCustomFormContainer = () => {
    const context = useContext(CustomFormContainerContext);
    if (!context) {
        throw new Error('useCustomFormContainer must be used within a CustomFormContainerProvider');
    }
    return context;
};