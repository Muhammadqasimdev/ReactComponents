import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveFormContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveFormContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveFormContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveFormContainerContext = createContext<{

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
            </Suspense>
          </RequireRole>
        )
      }
    ]
  }
]);
    state: AdaptiveFormContainerState;
    dispatch: React.Dispatch<AdaptiveFormContainerAction>;
} | undefined>(undefined);

const AdaptiveFormContainerReducer = (state: AdaptiveFormContainerState, action: AdaptiveFormContainerAction): AdaptiveFormContainerState => {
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

export const AdaptiveFormContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveFormContainerReducer, initialState);

    return (
        <AdaptiveFormContainerContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveFormContainerContext.Provider>
    );
};

export const useAdaptiveFormContainer = () => {
    const context = useContext(AdaptiveFormContainerContext);
    if (!context) {
        throw new Error('useAdaptiveFormContainer must be used within a AdaptiveFormContainerProvider');
    }
    return context;
};