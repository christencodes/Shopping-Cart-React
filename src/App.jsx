import Navbar from "./Navbar";
import ShoppingArea from "./ShoppingArea";
import ShoppingProductArea from "./ShoppingProductsArea";
import ShoppingProducts from "./ShoppingProducts";
import ShoppingCart from "./ShoppingCart";

function App() {
  return (
    <div className="global h-full">
      <Navbar></Navbar>
      <ShoppingArea>
        <ShoppingProductArea>
          <ShoppingProducts></ShoppingProducts>
        </ShoppingProductArea>
        <ShoppingCart></ShoppingCart>
      </ShoppingArea>
    </div>
  );
}

export default App;
