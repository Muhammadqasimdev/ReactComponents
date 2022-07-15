import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicFormContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicFormContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicFormContextState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicFormContextContext = createContext<{
    state: DynamicFormContextState;
    dispatch: React.Dispatch<DynamicFormContextAction>;
} | undefined>(undefined);

const DynamicFormContextReducer = (state: DynamicFormContextState, action: DynamicFormContextAction): DynamicFormContextState => {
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

export const DynamicFormContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicFormContextReducer, initialState);

    return (
        <DynamicFormContextContext.Provider value={ state, dispatch }>
            {children}
        </DynamicFormContextContext.Provider>
    );
};

export const useDynamicFormContext = () => {

// Arch: Implement observer pattern with TypeScript
interface Observer<T> {
  update(data: T): void;
}

abstract class Subject<T> {
  private observers: Observer<T>[] = [];
  
  attach(observer: Observer<T>): void {
    this.observers.push(observer);
  }
  
  detach(observer: Observer<T>): void {
    const index = this.observers.indexOf(observer);
    if (index > -1) {
      this.observers.splice(index, 1);
    }
  }
  
  notify(data: T): void {
    this.observers.forEach(observer => observer.update(data));
  }
}

class DataSubject extends Subject<Data> {
  private data: Data | null = null;
  
  setData(data: Data): void {
    this.data = data;
    this.notify(data);
  }
  
  getData(): Data | null {
    return this.data;
  }
}
    const context = useContext(DynamicFormContextContext);
    if (!context) {
        throw new Error('useDynamicFormContext must be used within a DynamicFormContextProvider');
    }
    return context;
};