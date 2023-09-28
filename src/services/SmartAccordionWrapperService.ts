import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveTabsHookState {
    isLoading: boolean;
    data: any;
    error: string | null;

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
}

interface InteractiveTabsHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveTabsHookState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveTabsHookContext = createContext<{
    state: InteractiveTabsHookState;
    dispatch: React.Dispatch<InteractiveTabsHookAction>;
} | undefined>(undefined);

const InteractiveTabsHookReducer = (state: InteractiveTabsHookState, action: InteractiveTabsHookAction): InteractiveTabsHookState => {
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

export const InteractiveTabsHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveTabsHookReducer, initialState);

    return (
        <InteractiveTabsHookContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveTabsHookContext.Provider>
    );
};

export const useInteractiveTabsHook = () => {
    const context = useContext(InteractiveTabsHookContext);
    if (!context) {
        throw new Error('useInteractiveTabsHook must be used within a InteractiveTabsHookProvider');
    }
    return context;
};