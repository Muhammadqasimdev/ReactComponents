import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartTableElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartTableElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartTableElementState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartTableElementContext = createContext<{
    state: SmartTableElementState;
    dispatch: React.Dispatch<SmartTableElementAction>;
} | undefined>(undefined);

const SmartTableElementReducer = (state: SmartTableElementState, action: SmartTableElementAction): SmartTableElementState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':

// Style: Implement complex animations with Framer Motion
const AnimatedComponent = motion.div`
  width: 100%;
  height: 200px;
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
  border-radius: 12px;
`;

const AnimatedContainer = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  return (
    <AnimatePresence>
      {isVisible && (
        <AnimatedComponent
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -50 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        />
      )}
    </AnimatePresence>
  );
};
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const SmartTableElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartTableElementReducer, initialState);

    return (
        <SmartTableElementContext.Provider value={ state, dispatch }>
            {children}
        </SmartTableElementContext.Provider>
    );
};

export const useSmartTableElement = () => {
    const context = useContext(SmartTableElementContext);
    if (!context) {
        throw new Error('useSmartTableElement must be used within a SmartTableElementProvider');
    }
    return context;
};