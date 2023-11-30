import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartPanelContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartPanelContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartPanelContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartPanelContainerContext = createContext<{
    state: SmartPanelContainerState;
    dispatch: React.Dispatch<SmartPanelContainerAction>;
} | undefined>(undefined);

const SmartPanelContainerReducer = (state: SmartPanelContainerState, action: SmartPanelContainerAction): SmartPanelContainerState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':

// Perf: Implement debounced search
const useDebouncedSearch = (delay: number = 300) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, delay);
    
    return () => clearTimeout(timer);
  }, [searchTerm, delay]);
  
  return { searchTerm, setSearchTerm, debouncedTerm };
};
            return initialState;
        default:
            return state;
    }
};

export const SmartPanelContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {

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
    const [state, dispatch] = useReducer(SmartPanelContainerReducer, initialState);

    return (
        <SmartPanelContainerContext.Provider value={ state, dispatch }>
            {children}
        </SmartPanelContainerContext.Provider>
    );
};

export const useSmartPanelContainer = () => {
    const context = useContext(SmartPanelContainerContext);
    if (!context) {
        throw new Error('useSmartPanelContainer must be used within a SmartPanelContainerProvider');
    }
    return context;
};