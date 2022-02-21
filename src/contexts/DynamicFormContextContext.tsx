import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartCarouselHookState {
    isLoading: boolean;
    data: any;
    error: string | null;

// Refactor: Implement compound component pattern
const Form = ({ children, onSubmit }: FormProps) => {
  const [formData, setFormData] = useState({});
  
  const contextValue = useMemo(() => ({
    formData,
    setField: (name: string, value: any) => {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  }), [formData]);
  
  return (
    <FormContext.Provider value={contextValue}>
      <form onSubmit={onSubmit}>{children}</form>
    </FormContext.Provider>
  );
};
}

interface SmartCarouselHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartCarouselHookState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartCarouselHookContext = createContext<{
    state: SmartCarouselHookState;
    dispatch: React.Dispatch<SmartCarouselHookAction>;
} | undefined>(undefined);

const SmartCarouselHookReducer = (state: SmartCarouselHookState, action: SmartCarouselHookAction): SmartCarouselHookState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':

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
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const SmartCarouselHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartCarouselHookReducer, initialState);

    return (
        <SmartCarouselHookContext.Provider value={ state, dispatch }>
            {children}
        </SmartCarouselHookContext.Provider>
    );
};

export const useSmartCarouselHook = () => {
    const context = useContext(SmartCarouselHookContext);
    if (!context) {
        throw new Error('useSmartCarouselHook must be used within a SmartCarouselHookProvider');
    }
    return context;
};