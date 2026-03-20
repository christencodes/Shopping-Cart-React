import { ShoppingCart } from "lucide-react";
import { Languages } from "lucide-react";
import { Search } from "lucide-react";
import { LucideSmile } from "lucide-react";
import { User2 } from "lucide-react";
import { useContext } from "react";
import { useCart } from "./ShoppingInfoObserver";

export default function Navbar() {
  const { itemCount } = useCart();

  return (
    <div className="w-full px-20 py-4 flex justify-between items-center bg-white shadow-2xl/20">
      <div className="logo">
        <LucideSmile size={50} />
      </div>
      <div className="navigation text-gray-700 ">
        <ul className="list flex gap-5 appearance-none">
          <li className="hover:underline">
            <a href="">Home</a>
          </li>
          <li className="hover:underline">
            <a href="">Shop</a>
          </li>
          <li className="hover:underline">
            <a href="">Collections</a>
          </li>
          <li className="hover:underline">
            <a href="">About</a>
          </li>
        </ul>
      </div>
      <div className="userInput relative flex items-center ">
        <input
          className="border-2 px-4 py-3 rounded-lg font-semibold focus:outline-0 w-90"
          type="text"
          placeholder="Search for products"
        />
        <Search className="absolute right-4" color="#4a5565" />
      </div>
      <div className="extras flex justify center items-center gap-7">
        <div className="group lang flex gap-4 px-6 py-4 bg-black rounded-lg cursor-pointer">
          <Languages
            className="group-hover:rotate-30 transition-all duration-300"
            color="white"
          />
          <p className="text-white tracking-widest font-bold">English</p>
        </div>
        <div className="relative group cart-button px-6 py-4 flex gap-4 bg-black rounded-lg cursor-pointer ">
          <div
            className={`${itemCount() > 0 ? "opacity-100" : "opacity-0"} absolute h-10 w-10 -top-3 -right-3 bg-yellow-300 rounded-full flex justify-center items-center`}
          >
            <p className="text-black font-bold">{itemCount()}</p>
          </div>
          <ShoppingCart
            className="group-hover:rotate-30 transition-all duration-300"
            color="white"
          />
          <p className="text-white tracking-widest font-bold uppercase">Cart</p>
        </div>
        <div className="bg-gray-500 p-3 rounded-full border-3 border-black/20 cursor-pointer">
          <User2
            className="hover:scale-110 transition-all duration-300"
            color="white"
            size={28}
          ></User2>
        </div>
      </div>
    </div>
  );
}
