import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleCardContextState {

// Fix: Optimize re-renders with proper dependencies
const memoizedValue = useMemo(() => {
  return expensiveCalculation(data);
}, [data.id, data.timestamp]);
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleCardContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';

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
    payload?: any;
}

const initialState: FlexibleCardContextState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleCardContextContext = createContext<{
    state: FlexibleCardContextState;
    dispatch: React.Dispatch<FlexibleCardContextAction>;
} | undefined>(undefined);

const FlexibleCardContextReducer = (state: FlexibleCardContextState, action: FlexibleCardContextAction): FlexibleCardContextState => {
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

export const FlexibleCardContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleCardContextReducer, initialState);

    return (
        <FlexibleCardContextContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleCardContextContext.Provider>
    );
};

export const useFlexibleCardContext = () => {
    const context = useContext(FlexibleCardContextContext);
    if (!context) {
        throw new Error('useFlexibleCardContext must be used within a FlexibleCardContextProvider');
    }
    return context;
};