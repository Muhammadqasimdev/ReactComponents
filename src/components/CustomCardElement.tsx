import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartTabsElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartTabsElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartTabsElementState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartTabsElementContext = createContext<{
    state: SmartTabsElementState;
    dispatch: React.Dispatch<SmartTabsElementAction>;
} | undefined>(undefined);

const SmartTabsElementReducer = (state: SmartTabsElementState, action: SmartTabsElementAction): SmartTabsElementState => {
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

export const SmartTabsElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartTabsElementReducer, initialState);

    return (
        <SmartTabsElementContext.Provider value={ state, dispatch }>
            {children}
        </SmartTabsElementContext.Provider>
    );
};

export const useSmartTabsElement = () => {
    const context = useContext(SmartTabsElementContext);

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
    if (!context) {
        throw new Error('useSmartTabsElement must be used within a SmartTabsElementProvider');
    }
    return context;
};