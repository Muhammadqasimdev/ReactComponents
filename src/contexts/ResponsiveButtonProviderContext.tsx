import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleAccordionWrapperState {
    isLoading: boolean;
    data: any;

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
    error: string | null;
}

interface FlexibleAccordionWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleAccordionWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleAccordionWrapperContext = createContext<{
    state: FlexibleAccordionWrapperState;
    dispatch: React.Dispatch<FlexibleAccordionWrapperAction>;
} | undefined>(undefined);

const FlexibleAccordionWrapperReducer = (state: FlexibleAccordionWrapperState, action: FlexibleAccordionWrapperAction): FlexibleAccordionWrapperState => {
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

export const FlexibleAccordionWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleAccordionWrapperReducer, initialState);

    return (
        <FlexibleAccordionWrapperContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleAccordionWrapperContext.Provider>
    );
};

export const useFlexibleAccordionWrapper = () => {
    const context = useContext(FlexibleAccordionWrapperContext);
    if (!context) {
        throw new Error('useFlexibleAccordionWrapper must be used within a FlexibleAccordionWrapperProvider');
    }
    return context;
};