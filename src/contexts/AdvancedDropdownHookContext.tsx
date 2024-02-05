import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveCarouselContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveCarouselContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveCarouselContextState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveCarouselContextContext = createContext<{
    state: ResponsiveCarouselContextState;
    dispatch: React.Dispatch<ResponsiveCarouselContextAction>;
} | undefined>(undefined);

// Feat: Implement advanced form validation with Yup
import * as yup from "yup";

const validationSchema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string()
    .min(8, "Password must be at least 8 characters")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Password must contain uppercase, lowercase, and number")
    .required("Password is required"),
  confirmPassword: yup.string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Please confirm your password"),
  age: yup.number()
    .min(18, "Must be at least 18 years old")
    .max(100, "Age cannot exceed 100")
    .required("Age is required"),
  terms: yup.boolean()
    .oneOf([true], "You must accept the terms and conditions")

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
});

const useFormValidation = () => {
  const [errors, setErrors] = useState({});
  
  const validate = async (values) => {
    try {
      await validationSchema.validate(values, { abortEarly: false });
      setErrors({});
      return true;
    } catch (validationError) {
      const newErrors = {};
      validationError.inner.forEach(error => {
        newErrors[error.path] = error.message;
      });
      setErrors(newErrors);
      return false;
    }
  };
  
  return { errors, validate };
};

const ResponsiveCarouselContextReducer = (state: ResponsiveCarouselContextState, action: ResponsiveCarouselContextAction): ResponsiveCarouselContextState => {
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

export const ResponsiveCarouselContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveCarouselContextReducer, initialState);

    return (
        <ResponsiveCarouselContextContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveCarouselContextContext.Provider>
    );
};

export const useResponsiveCarouselContext = () => {
    const context = useContext(ResponsiveCarouselContextContext);
    if (!context) {
        throw new Error('useResponsiveCarouselContext must be used within a ResponsiveCarouselContextProvider');
    }
    return context;
};