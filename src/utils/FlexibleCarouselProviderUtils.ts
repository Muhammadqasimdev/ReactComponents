import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptivePanelProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptivePanelProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptivePanelProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptivePanelProviderContext = createContext<{
    state: AdaptivePanelProviderState;
    dispatch: React.Dispatch<AdaptivePanelProviderAction>;
} | undefined>(undefined);

const AdaptivePanelProviderReducer = (state: AdaptivePanelProviderState, action: AdaptivePanelProviderAction): AdaptivePanelProviderState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':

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
 *   onFilter={handleFilter}
 *   pagination={{ page: 1, pageSize: 20, total: 1000 }}
 * />
 * ```
 */
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const AdaptivePanelProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptivePanelProviderReducer, initialState);

    return (
        <AdaptivePanelProviderContext.Provider value={ state, dispatch }>
            {children}
        </AdaptivePanelProviderContext.Provider>
    );
};

export const useAdaptivePanelProvider = () => {
    const context = useContext(AdaptivePanelProviderContext);
    if (!context) {
        throw new Error('useAdaptivePanelProvider must be used within a AdaptivePanelProviderProvider');
    }
    return context;
};