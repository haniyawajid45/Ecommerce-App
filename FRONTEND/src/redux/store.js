import { createStore, combineReducers } from 'redux';
import productReducer from './productSlice';
import cartReducer from './cartSlice';

const rootReducer = combineReducers({
  products: productReducer,
  cart: cartReducer
});

const store = createStore(rootReducer);

export default store;
