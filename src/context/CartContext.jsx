import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
} from "react";

const CartContext = createContext();

const initialState = {
  items: [],
  total: 0,
};

const STORAGE_KEY = "campus-tees:cart";

function loadCart() {
  try {
    const items = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(items)) {
      return {
        items,
        total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      };
    }
  } catch {
    // Unreadable data is treated as an empty cart.
  }
  return initialState;
}

// A line is one shirt in one color and size.
const sameLine = (a, b) =>
  a.id === b.id && a.color === b.color && a.size === b.size;

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingItem = state.items.find((item) =>
        sameLine(item, action.payload),
      );

      let newItems;
      if (existingItem) {
        newItems = state.items.map((item) =>
          sameLine(item, action.payload)
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item,
        );
      } else {
        newItems = [...state.items, action.payload];
      }

      return {
        ...state,
        items: newItems,
        total: newItems.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0,
        ),
      };
    }

    case "REMOVE_FROM_CART": {
      const filteredItems = state.items.filter(
        (item) => !sameLine(item, action.payload),
      );
      return {
        ...state,
        items: filteredItems,
        total: filteredItems.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0,
        ),
      };
    }

    case "UPDATE_QUANTITY": {
      const updatedItems = state.items.map((item) =>
        sameLine(item, action.payload.line)
          ? { ...item, quantity: Math.max(1, action.payload.quantity) }
          : item,
      );
      return {
        ...state,
        items: updatedItems,
        total: updatedItems.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0,
        ),
      };
    }

    case "CLEAR_CART":
      return initialState;

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, null, loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // Storage is full or blocked: the cart still works until the page closes.
    }
  }, [state.items]);

  const addToCart = useCallback((product) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: product,
    });
  }, []);

  const removeFromCart = useCallback((line) => {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: line,
    });
  }, []);

  const updateQuantity = useCallback((line, quantity) => {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { line, quantity },
    });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR_CART" });
  }, []);

  const value = {
    items: state.items,
    total: state.total,
    itemCount: state.items.length,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
