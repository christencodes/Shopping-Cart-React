import { createContext, useContext, useEffect, useReducer } from "react";
//this is how we make the box
//payload is an object
const CartInfo = createContext();
// local storage - to hold on refresh ! =)

function cartReducer(state, action) {
  switch (action.type) {
    case "INCREMENT_ITEM": {
      const isThere = state.find((item) => item.name === action.payload.name);
      if (isThere) {
        return state.map((item) =>
          item.name === action.payload.name
            ? {
                ...item,
                count: action.payload.count,
                total: action.payload.total,
              }
            : item,
        );
      }
      return [...state, action.payload];
    }
    case "DECREMENT_ITEM": {
      return state
        .map((item) =>
          item.name === action.payload.name
            ? {
                ...item,
                count: action.payload.count,
                total: action.payload.total,
              }
            : item,
        )
        .filter((item) => item.count > 0);
    }

    default:
      return state;
  }
}

export function ShoppingProvider({ children }) {
  // name ,total, count

  //changing this from useState to useReducer
  const [itemList, dispatch] = useReducer(cartReducer, []);
  // const [itemList, setItemList] = useState([]);
  //we need something to calc the total amount of items in the cart

  useEffect(() => {
    console.log(itemList);
  }, [itemList]);

  function incrementItem(name, total, count) {
    dispatch({
      type: "INCREMENT_ITEM",
      payload: { name, total, count },
    });
  }

  function decrementItem(name, total, count) {
    dispatch({
      type: "DECREMENT_ITEM",
      payload: { name, total, count },
    });
  }

  function itemCount() {
    const currentCount = itemList.reduce((acc, next) => acc + next.count, 0);
    return currentCount;
  }

  function itemTotal() {
    const itemTotal = itemList.reduce((acc, current) => acc + current.total, 0);
    return itemTotal;
  }

  return (
    <CartInfo.Provider
      value={{ itemList, itemCount, itemTotal, incrementItem, decrementItem }}
    >
      {children}
    </CartInfo.Provider>
  );
}

export function useCart() {
  return useContext(CartInfo);
}
