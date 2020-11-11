import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleAccordionProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleAccordionProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleAccordionProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleAccordionProviderContext = createContext<{
    state: FlexibleAccordionProviderState;
    dispatch: React.Dispatch<FlexibleAccordionProviderAction>;
} | undefined>(undefined);

const FlexibleAccordionProviderReducer = (state: FlexibleAccordionProviderState, action: FlexibleAccordionProviderAction): FlexibleAccordionProviderState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;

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

/**
 * @fileoverview Data Management Architecture
 * 
 * This module implements a comprehensive data management system with the following features:
 * - Automatic caching with configurable TTL
 * - Optimistic updates for better UX
 * - Background synchronization
 * - Conflict resolution strategies
 * - Offline support with queue management
 * 
 * Architecture Overview:
 * 1. Data Layer: Handles raw data operations and caching
 * 2. Business Logic Layer: Implements business rules and transformations
 * 3. Presentation Layer: Manages UI state and user interactions
 * 
 * @see {@link DataProvider} for the main provider component
 * @see {@link useData} for the primary hook
 * @see {@link DataContext} for the context interface
 */
 * />
 * ```
 */
        default:
            return state;
    }
};

export const FlexibleAccordionProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleAccordionProviderReducer, initialState);

    return (
        <FlexibleAccordionProviderContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleAccordionProviderContext.Provider>
    );
};

export const useFlexibleAccordionProvider = () => {
    const context = useContext(FlexibleAccordionProviderContext);
    if (!context) {
        throw new Error('useFlexibleAccordionProvider must be used within a FlexibleAccordionProviderProvider');
    }
    return context;
};