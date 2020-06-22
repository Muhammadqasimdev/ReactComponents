import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomDropdownElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomDropdownElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomDropdownElementState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomDropdownElementContext = createContext<{
    state: CustomDropdownElementState;
    dispatch: React.Dispatch<CustomDropdownElementAction>;
} | undefined>(undefined);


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

// Refactor: Optimize context with useMemo and useCallback
const DataContext = createContext<DataContextType | null>(null);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(dataReducer, initialState);
  
  const contextValue = useMemo(() => ({
    state,
    dispatch,
    actions: {
      updateData: useCallback((payload) => dispatch({ type: "UPDATE_DATA", payload }), []),
      resetData: useCallback(() => dispatch({ type: "RESET_DATA" }), [])
    }
  }), [state]);
  
  return <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>;
};
        {visibleItems.map((item, index) => (
          <div key={item.id} style={{ position: "absolute", top: (startIndex + index) * itemHeight }}>
            {item.content}
          </div>
        ))}
      </div>
    </div>
  );
};
const CustomDropdownElementReducer = (state: CustomDropdownElementState, action: CustomDropdownElementAction): CustomDropdownElementState => {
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

export const CustomDropdownElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomDropdownElementReducer, initialState);

    return (
        <CustomDropdownElementContext.Provider value={ state, dispatch }>
            {children}
        </CustomDropdownElementContext.Provider>
    );
};

export const useCustomDropdownElement = () => {
    const context = useContext(CustomDropdownElementContext);
    if (!context) {
        throw new Error('useCustomDropdownElement must be used within a CustomDropdownElementProvider');
    }
    return context;
};