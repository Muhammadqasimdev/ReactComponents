import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedAccordionViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedAccordionViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedAccordionViewState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedAccordionViewContext = createContext<{
    state: AdvancedAccordionViewState;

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
    dispatch: React.Dispatch<AdvancedAccordionViewAction>;
} | undefined>(undefined);

const AdvancedAccordionViewReducer = (state: AdvancedAccordionViewState, action: AdvancedAccordionViewAction): AdvancedAccordionViewState => {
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

export const AdvancedAccordionViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedAccordionViewReducer, initialState);

    return (
        <AdvancedAccordionViewContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedAccordionViewContext.Provider>
    );
};

export const useAdvancedAccordionView = () => {
    const context = useContext(AdvancedAccordionViewContext);
    if (!context) {
        throw new Error('useAdvancedAccordionView must be used within a AdvancedAccordionViewProvider');
    }
    return context;
};