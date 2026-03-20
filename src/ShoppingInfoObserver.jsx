import { createContext, useContext, useEffect, useState } from "react";
//this is how we make the box
const CartInfo = createContext();
// local storage - to hold on refresh ! =)
export function ShoppingProvider({ children }) {
  // name ,total, count
  const [itemList, setItemList] = useState([]);
  //we need something to calc the total amount of items in the cart

  useEffect(() => {
    console.log(itemList);
  }, [itemList]);

  function incrementItem(name, total, count) {
    let container;
    /* 
    Originally , I had const currentItems = itemList;
    this is incorrect because it's referencing the original itemList which is 'state'. I was attempting to mutate state directly.

    Solution : use .slice() to create a shallow copy
    Note : reflect on reference and value types
    */
    const currentItems = itemList.slice();

    if (currentItems.find((item) => item.name == name)) {
      container = currentItems.map((item) => {
        if (item.name == name) {
          return { ...item, count: count, total: total };
        }
        return item;
      });

      setItemList(container);
    }
    //------
    /*
      Originally, I had : 
      "currentItems.map((item) => {
        if (item.name == name) {
          return { ...item, count: count, total: total };
        }
        return;
      });""

      -------------

      The issue : after determining if the item is in the array, i use .map() on currentItems but nothing happes. My assumption was that I was altering the array but map() returns an array, it doesn't alter the original.

      Solution: 
      
      */

    if (!currentItems.find((item) => item.name == name)) {
      currentItems.push({ name: name, total: total, count: count });
      setItemList(currentItems);
    }
  }

  /* 
        .map((item) => {
        if (item.name == name) {
          return { ...item, count: count - 1 };
        }
        return;
      })
  Issue: I've been using this pattern in this project a lot. I map, I return an updated object, If it's not there per condition, I return.

  When using map you have to return 'something'. I'm effectively returning nothing when it's on that iteration.

  Solution: I need to return something..preferably the current item in the iterable.

  */

  //I may need to pass price
  function decrementItem(name, total, count) {
    const updatedItemList = itemList
      .map((item) => {
        if (item.name == name) {
          return { ...item, count: count - 1, total: total };
        }
        return item;
      })
      .filter((item) => item.count > 0);

    setItemList(updatedItemList);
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
