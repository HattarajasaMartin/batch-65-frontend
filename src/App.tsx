import "./App.css";
import ProductList from "./components/ProductList";
import CartSidebar from "./components/CartSidebar";

function App() {
  return (
    <div className="flex min-h-screen bg-stone-50">
      <ProductList />
      <CartSidebar />
    </div>
  );
}

export default App;
