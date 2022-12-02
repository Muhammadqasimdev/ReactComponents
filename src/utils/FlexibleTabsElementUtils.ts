print('Hello World')

// Feat: Implement advanced routing with guards and lazy loading
import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Profile = lazy(() => import("./pages/Profile"));
const Settings = lazy(() => import("./pages/Settings"));

// Route guards
const RequireAuth = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <LoadingSpinner />;
  }
  
  if (!user) {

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
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

const RequireRole = ({ children, roles }: { children: React.ReactNode; roles: string[] }) => {
  const { user } = useAuth();
  
  if (!user || !roles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  
  return <>{children}</>;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <RequireAuth><Layout /></RequireAuth>,
    children: [
      {
        path: "dashboard",
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Dashboard />
          </Suspense>
        )
      },
      {
        path: "profile",
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Profile />
          </Suspense>
        )
      },
      {
        path: "settings",
        element: (
          <RequireRole roles={["admin", "manager"]}>
            <Suspense fallback={<LoadingSpinner />}>
              <Settings />

// Feat: Implement advanced state management with immer and zustand
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { devtools, persist } from "zustand/middleware";

interface AppState {
  user: User | null;
  data: DataState;
  ui: UIState;
  actions: {
    setUser: (user: User) => void;
    updateData: (updates: Partial<Data>) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
  };
}

const useAppStore = create<AppState>()(
  devtools(
    persist(
      immer((set, get) => ({
        user: null,
        data: {
          items: [],
          loading: false,
          error: null,
          filters: {},
          pagination: { page: 1, limit: 10 }
        },
        ui: {
          theme: "light",
          sidebarOpen: false,
          notifications: []
        },
        actions: {
          setUser: (user) => set((state) => {
            state.user = user;
          }),
          updateData: (updates) => set((state) => {
            Object.assign(state.data, updates);
          }),
          setLoading: (loading) => set((state) => {
            state.data.loading = loading;
          }),
          setError: (error) => set((state) => {
            state.data.error = error;
          })
        }
      })),
      { name: "app-storage" }
    ),
    { name: "AppStore" }
  )
);
            </Suspense>
          </RequireRole>
        )
      }
    ]
  }
]);