import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartModalWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartModalWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartModalWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartModalWrapperContext = createContext<{
    state: SmartModalWrapperState;
    dispatch: React.Dispatch<SmartModalWrapperAction>;
} | undefined>(undefined);

const SmartModalWrapperReducer = (state: SmartModalWrapperState, action: SmartModalWrapperAction): SmartModalWrapperState => {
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

export const SmartModalWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartModalWrapperReducer, initialState);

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

    return (
        <SmartModalWrapperContext.Provider value={ state, dispatch }>
            {children}
        </SmartModalWrapperContext.Provider>
    );
};

export const useSmartModalWrapper = () => {
    const context = useContext(SmartModalWrapperContext);
    if (!context) {
        throw new Error('useSmartModalWrapper must be used within a SmartModalWrapperProvider');
    }
    return context;
};