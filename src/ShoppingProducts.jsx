import { products } from "./products";
import Product from "./Product";

export default function ShoppingProducts() {
  return (
    <div className="h-fit bg-white flex flex-col  rounded-2xl px-10 py-8  ">
      {products.map((product) => (
        <Product {...product} />
      ))}
    </div>
  );
}
