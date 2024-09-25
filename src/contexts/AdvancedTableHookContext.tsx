import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveAccordionWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveAccordionWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}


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
const initialState: InteractiveAccordionWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveAccordionWrapperContext = createContext<{
    state: InteractiveAccordionWrapperState;
    dispatch: React.Dispatch<InteractiveAccordionWrapperAction>;
} | undefined>(undefined);

const InteractiveAccordionWrapperReducer = (state: InteractiveAccordionWrapperState, action: InteractiveAccordionWrapperAction): InteractiveAccordionWrapperState => {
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

export const InteractiveAccordionWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveAccordionWrapperReducer, initialState);

    return (
        <InteractiveAccordionWrapperContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveAccordionWrapperContext.Provider>
    );
};

export const useInteractiveAccordionWrapper = () => {
    const context = useContext(InteractiveAccordionWrapperContext);
    if (!context) {
        throw new Error('useInteractiveAccordionWrapper must be used within a InteractiveAccordionWrapperProvider');
    }
    return context;
};