import { combineReducers, createStore } from 'redux';
import { composeWithDevTools } from 'redux-devtools-extension';

import accountReducer from './slices/accountSlice';
import customerReducer from './slices/customerSlice';

const rootReducer = combineReducers({
    account: accountReducer,
    customer: customerReducer,
});

export default createStore(rootReducer, composeWithDevTools());
