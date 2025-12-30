// Product Reducer using plain Redux
const initialState = {
  items: (() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        name: "Chanel No. 5",
        description: "A timeless fragrance for women",
        price: 120.00,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=800&fit=crop&q=80",
      },
      {
        id: 2,
        name: "Dior Sauvage",
        description: "A robust, fresh fragrance for men",
        price: 95.00,
        image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800&h=800&fit=crop&q=80",
      },
      {
        id: 3,
        name: "Gucci Flora",
        description: "Floral notes for a refreshing experience",
        price: 110.00,
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&h=800&fit=crop&q=80",
      }
    ];
  })()
};

export const ADD_PRODUCT = 'ADD_PRODUCT';
export const SET_PRODUCTS = 'SET_PRODUCTS';

export const addProduct = (product) => ({
  type: ADD_PRODUCT,
  payload: product
});

export const setProducts = (products) => ({
  type: SET_PRODUCTS,
  payload: products
});

export default function productReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_PRODUCT: {
      const newProduct = {
        ...action.payload,
        id: action.payload.id ?? (state.items.length > 0 ? Math.max(...state.items.map(p => p.id)) + 1 : 1)
      };
      const updatedItems = [...state.items, newProduct];
      localStorage.setItem("products", JSON.stringify(updatedItems));
      return { ...state, items: updatedItems };
    }
    case SET_PRODUCTS:
      localStorage.setItem("products", JSON.stringify(action.payload));
      return { ...state, items: action.payload };
    default:
      return state;
  }
}
