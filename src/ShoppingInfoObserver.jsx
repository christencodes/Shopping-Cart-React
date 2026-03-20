import { useContext, useEffect, useState } from "react";

export default function ShoppingProvider() {
  const CartInfo = useContext();
  // name ,total, count
  const [itemList, setItemList] = useState([{ name: "", total: 0, count: 0 }]);

  function updateItem(total, count) {
    const filteredItems = itemList.filter((items) => items.count > 0);

    setItemList(
      filteredItems.map((item) => {
        if (item.name == name) {
          return { ...item, total, count };
        }
        return item;
      }),
    );

    // setItemList((filteredItems) => {
    //   if (item.name == name) {
    //     return { name, count, total };
    //   }
    //   return item;
    // });
  }

  function addItem(name, total, count) {
    setItemList((items) => [{ name, total, count }, ...items]);
  }

  function setItem(name, total, count) {
    // we need to check if them item is in itemList
    itemList.includes((item) => item.name == name)
      ? updateItem(total, count)
      : addItem(name, total, count);
    //if the item is in item list we need to increment/decrement
    //if the item is 0 - remove item from list
    //setItemList
  }
}
