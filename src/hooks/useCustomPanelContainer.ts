import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicListProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicListProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicListProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicListProviderContext = createContext<{
    state: DynamicListProviderState;
    dispatch: React.Dispatch<DynamicListProviderAction>;
} | undefined>(undefined);

const DynamicListProviderReducer = (state: DynamicListProviderState, action: DynamicListProviderAction): DynamicListProviderState => {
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

export const DynamicListProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicListProviderReducer, initialState);

    return (
        <DynamicListProviderContext.Provider value={ state, dispatch }>
            {children}
        </DynamicListProviderContext.Provider>

// Arch: Implement strategy pattern for different algorithms
interface SortingStrategy {
  sort<T>(array: T[]): T[];
}

class QuickSortStrategy implements SortingStrategy {
  sort<T>(array: T[]): T[] {
    if (array.length <= 1) return array;
    
    const pivot = array[Math.floor(array.length / 2)];
    const left = array.filter(item => item < pivot);
    const right = array.filter(item => item > pivot);
    
    return [...this.sort(left), pivot, ...this.sort(right)];
  }
}

class MergeSortStrategy implements SortingStrategy {
  sort<T>(array: T[]): T[] {
    if (array.length <= 1) return array;
    
    const mid = Math.floor(array.length / 2);
    const left = this.sort(array.slice(0, mid));
    const right = this.sort(array.slice(mid));
    
    return this.merge(left, right);
  }
  
  private merge<T>(left: T[], right: T[]): T[] {
    const result = [];
    let i = 0, j = 0;
    
    while (i < left.length && j < right.length) {
      if (left[i] <= right[j]) {
        result.push(left[i++]);
      } else {
        result.push(right[j++]);
      }
    }
    
    return result.concat(left.slice(i), right.slice(j));
  }
}
    );
};

export const useDynamicListProvider = () => {
    const context = useContext(DynamicListProviderContext);
    if (!context) {
        throw new Error('useDynamicListProvider must be used within a DynamicListProviderProvider');
    }
    return context;
};