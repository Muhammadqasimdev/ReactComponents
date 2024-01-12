import React, { createContext, useContext, useReducer, ReactNode } from 'react';


// Perf: Use Web Worker for heavy computations
const useWebWorker = (workerScript: string) => {
  const workerRef = useRef<Worker | null>(null);
  const [result, setResult] = useState(null);
  
  useEffect(() => {
    workerRef.current = new Worker(workerScript);
    workerRef.current.onmessage = (event) => {
      setResult(event.data);
    };
    
    return () => {
      workerRef.current?.terminate();
    };
  }, [workerScript]);
  
  const postMessage = useCallback((data: any) => {
    workerRef.current?.postMessage(data);
  }, []);
  
  return { result, postMessage };
};
interface CustomTableContainerState {
    isLoading: boolean;
    data: any;

// Perf: Optimize component with React.memo and useMemo
const OptimizedComponent = React.memo<ComponentProps>(({ data, onAction }) => {
  const processedData = useMemo(() => {
    return data.map(item => ({
      ...item,
      processed: expensiveProcessing(item)
    }));
  }, [data]);
  
  const handleAction = useCallback((id: string) => {
    onAction(id);
  }, [onAction]);
  
  return (
    <div>
      {processedData.map(item => (
        <Item key={item.id} data={item} onAction={handleAction} />
      ))}
    </div>
  );
});
    error: string | null;
}

interface CustomTableContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomTableContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomTableContainerContext = createContext<{
    state: CustomTableContainerState;
    dispatch: React.Dispatch<CustomTableContainerAction>;
} | undefined>(undefined);

const CustomTableContainerReducer = (state: CustomTableContainerState, action: CustomTableContainerAction): CustomTableContainerState => {

// Refactor: Extract custom hook for complex logic
const useDataManager = (initialData: Data[]) => {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const updateData = useCallback(async (updates: Partial<Data>[]) => {
    setLoading(true);
    try {
      const result = await api.updateData(updates);
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);
  
  return { data, loading, error, updateData };
};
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

export const CustomTableContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomTableContainerReducer, initialState);

    return (
        <CustomTableContainerContext.Provider value={ state, dispatch }>
            {children}
        </CustomTableContainerContext.Provider>
    );
};

export const useCustomTableContainer = () => {
    const context = useContext(CustomTableContainerContext);
    if (!context) {
        throw new Error('useCustomTableContainer must be used within a CustomTableContainerProvider');
    }
    return context;
};