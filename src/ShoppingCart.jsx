import { BoxIcon } from "lucide-react";
import { Truck } from "lucide-react";
import { CreditCardIcon } from "lucide-react";
import { Tag } from "lucide-react";

export default function ShoppingCart() {
  return (
    <div className="bg-white max-w-160 w-full h-fit rounded-2xl px-8 py-10 flex flex-col">
      <div className="flex flex-col gap-7">
        <div className="flex items-center justify-between">
          <h2 className="text-4xl font-semibold">Order Summary</h2>
          <p className="numberOfItems font-semibold text-2xl text-black/60">
            10 items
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
            <p className="text-3xl font-semibold">$406.00</p>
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
            <p className="text-3xl font-semibold">$406.00</p>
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
            <p className="text-3xl font-semibold">$406.00</p>
          </div>
        </div>

        <div className="tax  flex justify-between items-center">
          <div className="flex gap-3 items-center flex-between ">
            <div className="h-15 w-15 text-green-500 bg-green-100 flex items-center justify-center rounded-xl">
              <Tag size={32}></Tag>
            </div>
            <p className="text-black/60 text-3xl font-semibold">Coupon</p>
          </div>
          <div>
            <p className="text-3xl font-semibold">Applied</p>
          </div>
        </div>
      </div>
    </div>
  );
}
