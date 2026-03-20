import { BoxIcon } from "lucide-react";
import { Truck } from "lucide-react";
import { CreditCardIcon } from "lucide-react";
import { Tag } from "lucide-react";
import { useContext } from "react";

import { useCart } from "./ShoppingInfoObserver";

export default function ShoppingCart() {
  const { itemCount, itemTotal } = useCart();

  const shipping = 7 * itemCount();
  const tax = itemTotal() * 0.0825;
  const finalTotal = itemTotal() + shipping + tax;

  return (
    <div className="bg-white max-w-160 w-full h-fit rounded-2xl px-8 py-10 flex flex-col">
      <div className="flex flex-col gap-7">
        <div className="flex items-center justify-between">
          <h2 className="text-4xl font-semibold">Order Summary</h2>
          <p className="numberOfItems font-semibold text-2xl text-black/60">
            {itemCount()} items
          </p>
        </div>

        <div className="subTotal flex justify-between items-center">
          <div className="flex gap-3 items-center flex-between ">
            <div className="h-15 w-15 bg-gray-200 flex items-center justify-center rounded-xl ">
              <BoxIcon size={32}></BoxIcon>
            </div>
            <p className="text-black/60 text-3xl font-semibold">Subtotal</p>
          </div>
          <div>
            <p className="text-3xl font-semibold">${itemTotal()}</p>
          </div>
        </div>

        <div className="shipping  flex justify-between items-center">
          <div className="flex gap-3 items-center flex-between ">
            <div className="h-15 w-15 bg-gray-200 flex items-center justify-center rounded-xl">
              <Truck size={32}></Truck>
            </div>
            <p className="text-black/60 text-3xl font-semibold">Shipping</p>
          </div>
          <div>
            <p className="text-3xl font-semibold">${shipping}</p>
          </div>
        </div>

        <div className="tax  flex justify-between items-center">
          <div className="flex gap-3 items-center flex-between ">
            <div className="h-15 w-15 bg-gray-200 flex items-center justify-center rounded-xl">
              <CreditCardIcon size={32}></CreditCardIcon>
            </div>
            <p className="text-black/60 text-3xl font-semibold">Tax</p>
          </div>
          <div>
            <p className="text-3xl font-semibold">${tax.toFixed(2)}</p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t-2 pt-4">
          <h2 className="text-4xl font-semibold">Total</h2>
          <p className="numberOfItems font-semibold text-4xl text-black">
            ${finalTotal.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}
