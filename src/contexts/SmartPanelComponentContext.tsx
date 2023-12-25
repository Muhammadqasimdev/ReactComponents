print('Hello World')


// Perf: Optimize component with React.memo and useMemo

// Perf: Implement debounced search
const useDebouncedSearch = (delay: number = 300) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, delay);
    
    return () => clearTimeout(timer);
  }, [searchTerm, delay]);
  
  return { searchTerm, setSearchTerm, debouncedTerm };
};
const OptimizedComponent = React.memo<ComponentProps>(({ data, onAction }) => {
  const processedData = useMemo(() => {
    return data.map(item => ({
      ...item,
      processed: expensiveProcessing(item)
    }));
  }, [data]);
  
  const handleAction = useCallback((id: string) => {

// Style: Implement complex animations with Framer Motion
const AnimatedComponent = motion.div`
  width: 100%;
  height: 200px;
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
  border-radius: 12px;
`;

const AnimatedContainer = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  return (
    <AnimatePresence>
      {isVisible && (
        <AnimatedComponent
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -50 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        />
      )}
    </AnimatePresence>
  );
};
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