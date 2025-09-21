import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../Store";
import { products as productData } from "../Data/Products";
import "./../styles/productList.css";

export default function ProductList() {
  const dispatch = useDispatch();
  const products = useSelector((state: RootState) => state.products);
  const [quantities, setQuantities] = useState<{ [id: number]: number }>({});
  const [notification, setNotification] = useState("");

  useEffect(() => {
    dispatch({ type: "SET_PRODUCTS", payload: productData });

    const initialQuantities: { [id: number]: number } = {};
    productData.forEach((p) => {
      initialQuantities[p.id] = Math.max(p.quantity, 1);
    });
    setQuantities(initialQuantities);
  }, [dispatch]);

  const handleQuantityChange = (id: number, value: number) => {
    const newValue = Math.max(value, 1);
    setQuantities((prev) => ({ ...prev, [id]: newValue }));
  };

  const handleBuy = (product: typeof productData[0]) => {
    const selectedQuantity = quantities[product.id] || 1;

    if (product.quantity <= 0) {
      setNotification("Sản phẩm đã hết hàng");
      setTimeout(() => setNotification(""), 1000);
      return;
    }

    if (selectedQuantity > product.quantity) {
      alert("Số lượng sản phẩm vượt quá số lượng trong kho");
      return;
    }

    dispatch({
      type: "ADD_TO_CART",
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: selectedQuantity,
        maxQuantity: product.quantity,
      },
    });

    setNotification("Add to cart successfully");
    setTimeout(() => setNotification(""), 1000);
  };

  return (
    <div className="product-list">
      <div className="header">List Products</div>

      {notification && (
        <div
          className={
            notification.includes("hết hàng")
              ? "delete-success"
              : "success"
          }
        >
          {notification}
        </div>
      )}

      <div className="product-container">
        {products.map((p) => (
          <div key={p.id} className="product-row">
            <img src={p.image} alt={p.name} />
            <div className="product-details">
              <h3>{p.name}</h3>
              <p className="desc">{p.description}</p>
            </div>
            <div className="product-actions">
              <label>
                Quantity:
                <input
                  type="number"
                  min={1}
                  value={quantities[p.id] || 1}
                  onChange={(e) =>
                    handleQuantityChange(p.id, Number(e.target.value))
                  }
                />
              </label>
              <button
                className="price-button in-stock"
                disabled={p.quantity <= 0}
                onClick={() => handleBuy(p)}
              >
                {p.quantity > 0 ? `Buy (${p.price} USD)` : "Out of stock"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}