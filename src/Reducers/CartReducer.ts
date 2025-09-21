export type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  maxQuantity: number; 
};

export type CartAction =
  | { type: "ADD_TO_CART"; payload: CartItem }
  | { type: "REMOVE_FROM_CART"; payload: number }
  | { type: "UPDATE_QUANTITY"; payload: { id: number; quantity: number } }
  | { type: "CLEAR_CART" };

const initialState: CartItem[] = JSON.parse(localStorage.getItem("cart") || "[]");

export default function cartReducer(
  state = initialState,
  action: CartAction
): CartItem[] {
  let updatedCart: CartItem[] = [];

  switch (action.type) {
    case "ADD_TO_CART": {
      const exists = state.find(item => item.id === action.payload.id);
      if (exists) {
        const newQuantity = exists.quantity + 1;

        if (newQuantity > exists.maxQuantity) {
          alert("Số lượng sản phẩm vượt quá số lượng trong kho");
          return state;
        }

        updatedCart = state.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: newQuantity }
            : item
        );
      } else {
        updatedCart = [
          ...state,
          {
            ...action.payload,
            quantity: 1,
            maxQuantity: action.payload.quantity, 
          },
        ];
      }

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return updatedCart;
    }

    case "REMOVE_FROM_CART":
      updatedCart = state.filter(item => item.id !== action.payload);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return updatedCart;

    case "CLEAR_CART":
      localStorage.removeItem("cart");
      return [];

    default:
      return state;
  }
}
