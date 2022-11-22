import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveMenuHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveMenuHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveMenuHookState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveMenuHookContext = createContext<{
    state: ResponsiveMenuHookState;
    dispatch: React.Dispatch<ResponsiveMenuHookAction>;
} | undefined>(undefined);

const ResponsiveMenuHookReducer = (state: ResponsiveMenuHookState, action: ResponsiveMenuHookAction): ResponsiveMenuHookState => {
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
            return state;
    }
};

export const ResponsiveMenuHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveMenuHookReducer, initialState);

    return (
        <ResponsiveMenuHookContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveMenuHookContext.Provider>
    );
};

export const useResponsiveMenuHook = () => {
    const context = useContext(ResponsiveMenuHookContext);
    if (!context) {
        throw new Error('useResponsiveMenuHook must be used within a ResponsiveMenuHookProvider');
    }
    return context;
};