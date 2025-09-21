import ProductList from "./Components/ProductList";
import Cart from "./Components/Cart";
import "./styles/layout.css"; 

export default function App() {
  return (
    <div className="main-layout">
      <ProductList />
      <Cart />
      <div id="notification-root"></div> 
    </div>
  );
}
