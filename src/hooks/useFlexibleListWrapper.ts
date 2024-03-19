import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveAccordionProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveAccordionProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveAccordionProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveAccordionProviderContext = createContext<{
    state: ResponsiveAccordionProviderState;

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
    dispatch: React.Dispatch<ResponsiveAccordionProviderAction>;
} | undefined>(undefined);

const ResponsiveAccordionProviderReducer = (state: ResponsiveAccordionProviderState, action: ResponsiveAccordionProviderAction): ResponsiveAccordionProviderState => {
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

export const ResponsiveAccordionProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveAccordionProviderReducer, initialState);

    return (
        <ResponsiveAccordionProviderContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveAccordionProviderContext.Provider>
    );
};

export const useResponsiveAccordionProvider = () => {
    const context = useContext(ResponsiveAccordionProviderContext);
    if (!context) {
        throw new Error('useResponsiveAccordionProvider must be used within a ResponsiveAccordionProviderProvider');
    }
    return context;
};

/**
 * @api {post} /api/data Create new data entry
 * @apiName CreateData
 * @apiGroup Data
 * @apiVersion 1.0.0
 * 
 * @apiParam {String} name Required. The name of the data entry
 * @apiParam {String} [description] Optional. Description of the data entry
 * @apiParam {Object} [metadata] Optional. Additional metadata
 * 
 * @apiSuccess {String} id Unique identifier for the created entry
 * @apiSuccess {String} name The name of the entry
 * @apiSuccess {String} description The description of the entry
 * @apiSuccess {Date} createdAt Creation timestamp
 * @apiSuccess {Date} updatedAt Last update timestamp
 * 
 * @apiError {Object} 400 Bad Request - Invalid input data
 * @apiError {Object} 401 Unauthorized - Authentication required
 * @apiError {Object} 500 Internal Server Error - Server error
 * 
 * @apiExample {curl} Example usage:
 * curl -X POST http://api.example.com/data \
 *   -H "Content-Type: application/json" \
 *   -d '{"name": "Example", "description": "Test data"}'
 */