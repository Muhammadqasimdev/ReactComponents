import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveDropdownProviderState {

// Refactor: Implement virtualization for large lists
const VirtualizedList = ({ items, itemHeight, containerHeight }: VirtualizedListProps) => {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const visibleItems = useMemo(() => {
    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = Math.min(startIndex + Math.ceil(containerHeight / itemHeight), items.length);
    return items.slice(startIndex, endIndex);
  }, [scrollTop, itemHeight, containerHeight, items]);
  
  return (
    <div ref={containerRef} style={{ height: containerHeight, overflow: "auto" }}>
      <div style={{ height: items.length * itemHeight }}>
        {visibleItems.map((item, index) => (
          <div key={item.id} style={{ position: "absolute", top: (startIndex + index) * itemHeight }}>
            {item.content}
          </div>
        ))}
      </div>
    </div>
  );
};
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveDropdownProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';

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
    payload?: any;
}

const initialState: ResponsiveDropdownProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveDropdownProviderContext = createContext<{
    state: ResponsiveDropdownProviderState;
    dispatch: React.Dispatch<ResponsiveDropdownProviderAction>;
} | undefined>(undefined);

const ResponsiveDropdownProviderReducer = (state: ResponsiveDropdownProviderState, action: ResponsiveDropdownProviderAction): ResponsiveDropdownProviderState => {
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

export const ResponsiveDropdownProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveDropdownProviderReducer, initialState);

    return (
        <ResponsiveDropdownProviderContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveDropdownProviderContext.Provider>
    );
};

export const useResponsiveDropdownProvider = () => {
    const context = useContext(ResponsiveDropdownProviderContext);
    if (!context) {
        throw new Error('useResponsiveDropdownProvider must be used within a ResponsiveDropdownProviderProvider');
    }
    return context;
};