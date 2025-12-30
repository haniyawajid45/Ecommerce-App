// Cart Reducer using plain Redux
const initialState = {
  items: (() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  })()
};

export const ADD_TO_CART = 'ADD_TO_CART';
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
export const CLEAR_CART = 'CLEAR_CART';

export const addToCart = (product) => ({
  type: ADD_TO_CART,
  payload: product
});

export const removeFromCart = (productId) => ({
  type: REMOVE_FROM_CART,
  payload: productId
});

export const clearCart = () => ({
  type: CLEAR_CART
});

export default function cartReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TO_CART: {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      let updatedItems;
      
      if (existingItem) {
        updatedItems = state.items.map(item =>
          item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        updatedItems = [...state.items, { ...action.payload, quantity: 1 }];
      }
      
      localStorage.setItem("cart", JSON.stringify(updatedItems));
      return { ...state, items: updatedItems };
    }
    case REMOVE_FROM_CART: {
      const updatedItems = state.items.filter(item => item.id !== action.payload);
      localStorage.setItem("cart", JSON.stringify(updatedItems));
      return { ...state, items: updatedItems };
    }
    case CLEAR_CART:
      localStorage.setItem("cart", JSON.stringify([]));
      return { ...state, items: [] };
    default:
      return state;
  }
}
