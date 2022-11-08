import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicModalContextState {
    isLoading: boolean;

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
    data: any;
    error: string | null;
}

interface DynamicModalContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicModalContextState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicModalContextContext = createContext<{
    state: DynamicModalContextState;
    dispatch: React.Dispatch<DynamicModalContextAction>;
} | undefined>(undefined);

const DynamicModalContextReducer = (state: DynamicModalContextState, action: DynamicModalContextAction): DynamicModalContextState => {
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

export const DynamicModalContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicModalContextReducer, initialState);

    return (
        <DynamicModalContextContext.Provider value={ state, dispatch }>
            {children}
        </DynamicModalContextContext.Provider>
    );
};

export const useDynamicModalContext = () => {
    const context = useContext(DynamicModalContextContext);
    if (!context) {
        throw new Error('useDynamicModalContext must be used within a DynamicModalContextProvider');
    }
    return context;
};