export const formatDate = (date: Date): string => {{
    return new Intl.DateTimeFormat('en-US', {{
        year: 'numeric',
        month: 'long',
        day: 'numeric'

// Perf: Implement lazy loading for components
const LazyComponent = lazy(() => import("./HeavyComponent"));

const App = () => {
  const [showHeavy, setShowHeavy] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowHeavy(true)}>Load Heavy Component</button>
      {showHeavy && (
        <Suspense fallback={<div>Loading...</div>}>
          <LazyComponent />
        </Suspense>
      )}
    </div>
  );
};
    }}).format(date);
}};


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
export const debounce = <T extends (...args: any[]) => any>(
    func: T,
    delay: number
): ((...args: Parameters<T>) => void) => {{
    let timeoutId: NodeJS.Timeout;
    return (...args: Parameters<T>) => {{
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    }};
}};

export const throttle = <T extends (...args: any[]) => any>(
    func: T,
    limit: number
): ((...args: Parameters<T>) => void) => {{
    let inThrottle: boolean;
    return (...args: Parameters<T>) => {{
        if (!inThrottle) {{
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }}
    }};
}};