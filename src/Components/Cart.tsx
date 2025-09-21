import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import type { RootState } from "../Store";
import "./../styles/cart.css";

export default function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart);
  const [notification, setNotification] = useState("");

  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa sản phẩm này?");
    if (!confirmDelete) return;

    dispatch({ type: "REMOVE_FROM_CART", payload: id });
    setNotification("Delete cart successfully");

    setTimeout(() => {
      setNotification("");
    }, 2000);
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart">
      <h2>Your Cart</h2>

      {notification && <div className="delete-success">{notification}</div>}

      {cartItems.length === 0 ? (
        <p className="empty-cart">Empty product in your cart</p>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th>STT</th>
                <th>Name</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.price} USD</td>
                  <td>{item.quantity}</td>
                  <td>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="total">Total: {total} USD</p>
        </>
      )}
    </div>
  );
}