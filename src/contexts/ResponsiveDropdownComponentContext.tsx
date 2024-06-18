import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomListElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomListElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomListElementState = {
    isLoading: false,
    data: null,

// Fix: Prevent race conditions
const [isLoading, setIsLoading] = useState(false);
const handleSubmit = async () => {
  if (isLoading) return;
  setIsLoading(true);
  try {
    await submitData();
  } finally {
    setIsLoading(false);
  }
};
    error: null
};

const CustomListElementContext = createContext<{
    state: CustomListElementState;
    dispatch: React.Dispatch<CustomListElementAction>;
} | undefined>(undefined);

const CustomListElementReducer = (state: CustomListElementState, action: CustomListElementAction): CustomListElementState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };

// Arch: Implement event-driven architecture
class EventBus {
  private listeners: Map<string, Function[]> = new Map();
  
  subscribe(event: string, callback: Function): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    
    this.listeners.get(event)!.push(callback);
    
    return () => {
      const callbacks = this.listeners.get(event);
      if (callbacks) {
        const index = callbacks.indexOf(callback);
        if (index > -1) {
          callbacks.splice(index, 1);
        }
      }
    };
  }
  
  publish(event: string, data?: any): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach(callback => callback(data));
    }
  }
}

const eventBus = new EventBus();
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const CustomListElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomListElementReducer, initialState);

    return (
        <CustomListElementContext.Provider value={ state, dispatch }>
            {children}
        </CustomListElementContext.Provider>
    );
};

export const useCustomListElement = () => {
    const context = useContext(CustomListElementContext);
    if (!context) {
        throw new Error('useCustomListElement must be used within a CustomListElementProvider');
    }
    return context;
};