import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicTabsWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicTabsWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicTabsWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicTabsWrapperContext = createContext<{
    state: DynamicTabsWrapperState;
    dispatch: React.Dispatch<DynamicTabsWrapperAction>;
} | undefined>(undefined);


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
 *   onFilter={handleFilter}
 *   pagination={{ page: 1, pageSize: 20, total: 1000 }}
 * />
 * ```
 */
const DynamicTabsWrapperReducer = (state: DynamicTabsWrapperState, action: DynamicTabsWrapperAction): DynamicTabsWrapperState => {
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

export const DynamicTabsWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicTabsWrapperReducer, initialState);

    return (
        <DynamicTabsWrapperContext.Provider value={ state, dispatch }>
            {children}
        </DynamicTabsWrapperContext.Provider>
    );
};

export const useDynamicTabsWrapper = () => {
    const context = useContext(DynamicTabsWrapperContext);
    if (!context) {
        throw new Error('useDynamicTabsWrapper must be used within a DynamicTabsWrapperProvider');
    }
    return context;
};