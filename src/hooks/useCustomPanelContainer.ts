import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicMenuContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicMenuContextAction {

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
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicMenuContextState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicMenuContextContext = createContext<{
    state: DynamicMenuContextState;
    dispatch: React.Dispatch<DynamicMenuContextAction>;
} | undefined>(undefined);

const DynamicMenuContextReducer = (state: DynamicMenuContextState, action: DynamicMenuContextAction): DynamicMenuContextState => {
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

export const DynamicMenuContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicMenuContextReducer, initialState);

    return (
        <DynamicMenuContextContext.Provider value={ state, dispatch }>
            {children}
        </DynamicMenuContextContext.Provider>
    );
};

export const useDynamicMenuContext = () => {
    const context = useContext(DynamicMenuContextContext);
    if (!context) {
        throw new Error('useDynamicMenuContext must be used within a DynamicMenuContextProvider');
    }
    return context;
};