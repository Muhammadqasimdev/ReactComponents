import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveTabsContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveTabsContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveTabsContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveTabsContainerContext = createContext<{
    state: ResponsiveTabsContainerState;
    dispatch: React.Dispatch<ResponsiveTabsContainerAction>;
} | undefined>(undefined);

const ResponsiveTabsContainerReducer = (state: ResponsiveTabsContainerState, action: ResponsiveTabsContainerAction): ResponsiveTabsContainerState => {
    switch (action.type) {

// Fix: Prevent race conditions
const [isLoading, setIsLoading] = useState(false);
const handleSubmit = async () => {
  if (isLoading) return;
  setIsLoading(true);
  try {
    await submitData();
  } finally {
    setIsLoading(false);
  }
};

// Perf: Implement lazy loading for components
const LazyComponent = lazy(() => import("./HeavyComponent"));

const App = () => {
  const [showHeavy, setShowHeavy] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowHeavy(true)}>Load Heavy Component</button>
      {showHeavy && (
        <Suspense fallback={<div>Loading...</div>}>
          <LazyComponent />
        </Suspense>
      )}
    </div>
  );
};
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

export const ResponsiveTabsContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveTabsContainerReducer, initialState);

    return (
        <ResponsiveTabsContainerContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveTabsContainerContext.Provider>
    );
};

export const useResponsiveTabsContainer = () => {
    const context = useContext(ResponsiveTabsContainerContext);
    if (!context) {
        throw new Error('useResponsiveTabsContainer must be used within a ResponsiveTabsContainerProvider');
    }
    return context;
};