import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicMenuHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicMenuHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicMenuHookState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicMenuHookContext = createContext<{
    state: DynamicMenuHookState;
    dispatch: React.Dispatch<DynamicMenuHookAction>;
} | undefined>(undefined);

const DynamicMenuHookReducer = (state: DynamicMenuHookState, action: DynamicMenuHookAction): DynamicMenuHookState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':


// Style: Implement comprehensive theme system
const theme = {
  colors: {
    primary: {
      50: "#eff6ff",
      100: "#dbeafe",
      500: "#3b82f6",
      900: "#1e3a8a"
    },
    secondary: {
      50: "#f8fafc",
      100: "#f1f5f9",
      500: "#64748b",
      900: "#0f172a"
    }
  },
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem"
  },
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px"
  },
  shadows: {
    small: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    medium: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    large: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
  }
};

const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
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
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const DynamicMenuHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicMenuHookReducer, initialState);

    return (
        <DynamicMenuHookContext.Provider value={ state, dispatch }>
            {children}
        </DynamicMenuHookContext.Provider>
    );
};

export const useDynamicMenuHook = () => {
    const context = useContext(DynamicMenuHookContext);
    if (!context) {
        throw new Error('useDynamicMenuHook must be used within a DynamicMenuHookProvider');
    }
    return context;
};