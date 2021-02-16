import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomPanelContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomPanelContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomPanelContextState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomPanelContextContext = createContext<{
    state: CustomPanelContextState;
    dispatch: React.Dispatch<CustomPanelContextAction>;
} | undefined>(undefined);

const CustomPanelContextReducer = (state: CustomPanelContextState, action: CustomPanelContextAction): CustomPanelContextState => {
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

export const CustomPanelContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomPanelContextReducer, initialState);

    return (
        <CustomPanelContextContext.Provider value={ state, dispatch }>
            {children}
        </CustomPanelContextContext.Provider>
    );
};

// Arch: Implement repository pattern for data access
interface DataRepository {
  getById(id: string): Promise<Data>;
  getAll(filters?: FilterOptions): Promise<Data[]>;
  create(data: CreateDataRequest): Promise<Data>;
  update(id: string, data: UpdateDataRequest): Promise<Data>;
  delete(id: string): Promise<void>;
}

class ApiDataRepository implements DataRepository {
  constructor(private apiClient: ApiClient) {}
  
  async getById(id: string): Promise<Data> {
    const response = await this.apiClient.get(`/data/${id}`);
    return this.transformResponse(response);
  }
  
  async getAll(filters?: FilterOptions): Promise<Data[]> {
    const params = new URLSearchParams(filters);
    const response = await this.apiClient.get(`/data?${params}`);
    return response.data.map(this.transformResponse);
  }
  
  private transformResponse(response: any): Data {
    return {
      id: response.id,
      name: response.name,
      createdAt: new Date(response.created_at),
      updatedAt: new Date(response.updated_at)
    };
  }
}

export const useCustomPanelContext = () => {
    const context = useContext(CustomPanelContextContext);
    if (!context) {
        throw new Error('useCustomPanelContext must be used within a CustomPanelContextProvider');
    }
    return context;
};