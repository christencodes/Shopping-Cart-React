import { Minus } from "lucide-react";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

import { useCart } from "./ShoppingInfoObserver";

export default function Product({ name, description, price, img }) {
  const { itemList, itemCount, incrementItem, decrementItem } = useCart();

  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(price * count);

  // useEffect(() => {
  //   console.log(itemCount());
  // }, [count]);

  function onAdd() {
    if (count == 10) return;
    const currentCount = count + 1;
    const currentTotal = currentCount * price;
    setCount(currentCount);
    setTotal(currentTotal);
    incrementItem(name, currentTotal, currentCount);
  }

  function onSubtract() {
    if (count == 0) return;
    const currentCount = count - 1;
    const currentTotal = count * price;
    setCount(currentCount);
    setTotal(currentTotal);
    decrementItem(name, currentTotal, currentCount);
  }

  return (
    <div className="flex justify-between gap-4 w-full px-7 py-9  shadow-xl rounded-2xl">
      <div className="product-left flex gap-8 w-5/6 ">
        <img
          className="min-w-70 h-60   object-cover object-center rounded-xl "
          src={img}
          alt=""
        />
        <div className="product-info flex flex-col gap-3 justify-center">
          <h2 className="text-2xl text-black/70 font-semibold">{name}</h2>
          <p className="text-2xl text-black/60">{description}</p>

          <div className="count flex gap-9 mt-3 items-center">
            {/* decrement*/}
            <div
              onClick={() => onSubtract(name, total, count)}
              className="h-12 w-12 bg-gray-200 rounded-xl flex justify-center items-center"
            >
              <Minus></Minus>
            </div>

            <p className="count text-black/60 text-xl font-bold">{count}</p>

            {/* increment */}
            <div
              onClick={() => onAdd(name, total, count)}
              className="h-12 w-12 bg-gray-200 rounded-xl flex justify-center items-center"
            >
              <Plus></Plus>
            </div>
          </div>
        </div>
      </div>
      <div className="product-right flex flex-col items-center justify-around text-2xl">
        <p className="price">${price}</p>
        <p className="total">${total}</p>
      </div>
    </div>
  );
}
