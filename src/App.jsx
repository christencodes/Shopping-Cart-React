import Navbar from "./Navbar";
import ShoppingArea from "./ShoppingArea";
import ShoppingProductArea from "./ShoppingProductsArea";
import ShoppingProducts from "./ShoppingProducts";
import ShoppingCart from "./ShoppingCart";
import { ShoppingProvider } from "./ShoppingInfoObserver";

function App() {
  return (
    <ShoppingProvider>
      <div className="global h-full">
        <Navbar></Navbar>
        <ShoppingArea>
          <ShoppingProductArea>
            <ShoppingProducts></ShoppingProducts>
          </ShoppingProductArea>
          <ShoppingCart></ShoppingCart>
        </ShoppingArea>
      </div>
    </ShoppingProvider>
  );
}

export default App;
