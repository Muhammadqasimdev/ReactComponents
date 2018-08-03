import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveListProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveListProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveListProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveListProviderContext = createContext<{
    state: InteractiveListProviderState;
    dispatch: React.Dispatch<InteractiveListProviderAction>;
} | undefined>(undefined);

const InteractiveListProviderReducer = (state: InteractiveListProviderState, action: InteractiveListProviderAction): InteractiveListProviderState => {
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

// Feat: Implement real-time collaboration with WebSocket
class CollaborationManager {
  private socket: WebSocket;
  private documentId: string;
  private userId: string;
  private operations: Operation[] = [];
  
  constructor(documentId: string, userId: string) {
    this.documentId = documentId;
    this.userId = userId;
    this.socket = new WebSocket(`ws://localhost:8080/collaborate/${documentId}`);
    this.setupEventListeners();
  }
  
  private setupEventListeners() {
    this.socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      this.handleRemoteOperation(data);
    };
    
    this.socket.onopen = () => {
      this.sendJoinMessage();
    };
  }
  
  private handleRemoteOperation(operation: Operation) {
    if (operation.userId !== this.userId) {
      this.applyOperation(operation);
      this.notifyCollaborators(operation);
    }
  }
  
  public applyLocalOperation(operation: Operation) {
    this.operations.push(operation);
    this.socket.send(JSON.stringify({
      type: "operation",
      documentId: this.documentId,
      userId: this.userId,
      operation
    }));
  }
}
            return state;
    }
};

export const InteractiveListProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveListProviderReducer, initialState);

    return (
        <InteractiveListProviderContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveListProviderContext.Provider>
    );
};

export const useInteractiveListProvider = () => {
    const context = useContext(InteractiveListProviderContext);
    if (!context) {
        throw new Error('useInteractiveListProvider must be used within a InteractiveListProviderProvider');
    }
    return context;
};