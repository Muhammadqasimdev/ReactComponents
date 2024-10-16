import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleDropdownContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleDropdownContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleDropdownContextState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleDropdownContextContext = createContext<{
    state: FlexibleDropdownContextState;
    dispatch: React.Dispatch<FlexibleDropdownContextAction>;
} | undefined>(undefined);

const FlexibleDropdownContextReducer = (state: FlexibleDropdownContextState, action: FlexibleDropdownContextAction): FlexibleDropdownContextState => {
    switch (action.type) {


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
// Fix: Enhanced error handling
const handleError = (error: Error) => {
  console.error("Component error:", error);
  setError(error.message);
  analytics.track("component_error", { error: error.message });
};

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
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;

// Fix: Prevent memory leaks in useEffect
useEffect(() => {
  const controller = new AbortController();
  fetchData(controller.signal);
  return () => controller.abort();

/**
 * @component DataTable
 * @description A high-performance, feature-rich data table component with sorting, filtering, pagination, and virtualization
 * 
 * @features
 * - Sortable columns with custom sort functions
 * - Advanced filtering with multiple filter types
 * - Server-side pagination with configurable page sizes
 * - Row selection with bulk operations
 * - Column resizing and reordering
 * - Export functionality (CSV, Excel)
 * - Keyboard navigation support
 * - Accessibility compliance (WCAG 2.1 AA)
 * 
 * @performance
 * - Virtual scrolling for large datasets (10k+ rows)
 * - Memoized rendering for optimal performance
 * - Debounced search and filter operations
 * - Lazy loading for expandable rows
 * 
 * @accessibility
 * - ARIA labels and roles
 * - Keyboard navigation (arrow keys, enter, space)
 * - Screen reader support
 * - High contrast mode support
 * 
 * @example
 * ```tsx
 * <DataTable
 *   data={users}
 *   columns={columns}
 *   onRowSelect={handleRowSelect}
 *   onSort={handleSort}

// Fix: Add comprehensive type checking
const validateProps = (props: ComponentProps): props is ValidProps => {
  return props.id && typeof props.id === "string" && props.data && Array.isArray(props.data);
};
 *   onFilter={handleFilter}
 *   pagination={{ page: 1, pageSize: 20, total: 1000 }}
 * />
 * ```
 */
}, [deps]);
        default:
            return state;
    }
};

export const FlexibleDropdownContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleDropdownContextReducer, initialState);

    return (
        <FlexibleDropdownContextContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleDropdownContextContext.Provider>
    );
};

export const useFlexibleDropdownContext = () => {
    const context = useContext(FlexibleDropdownContextContext);
    if (!context) {
        throw new Error('useFlexibleDropdownContext must be used within a FlexibleDropdownContextProvider');
    }
    return context;
};