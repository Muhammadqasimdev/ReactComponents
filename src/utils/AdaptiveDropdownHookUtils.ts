import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleCarouselViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleCarouselViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleCarouselViewState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleCarouselViewContext = createContext<{
    state: FlexibleCarouselViewState;
    dispatch: React.Dispatch<FlexibleCarouselViewAction>;
} | undefined>(undefined);

const FlexibleCarouselViewReducer = (state: FlexibleCarouselViewState, action: FlexibleCarouselViewAction): FlexibleCarouselViewState => {
    switch (action.type) {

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

export const FlexibleCarouselViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleCarouselViewReducer, initialState);

    return (
        <FlexibleCarouselViewContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleCarouselViewContext.Provider>
    );
};

export const useFlexibleCarouselView = () => {
    const context = useContext(FlexibleCarouselViewContext);
    if (!context) {
        throw new Error('useFlexibleCarouselView must be used within a FlexibleCarouselViewProvider');
    }
    return context;
};