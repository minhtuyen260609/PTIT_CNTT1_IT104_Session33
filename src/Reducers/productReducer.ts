export type Product = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  description: string;
  inStock: boolean;
};

export type ProductAction =
  | { type: "SET_PRODUCTS"; payload: Product[] };

const initialState: Product[] = [];

export default function productReducer(
  state = initialState,
  action: ProductAction
): Product[] {
  switch (action.type) {
    case "SET_PRODUCTS":
      return action.payload;
    default:
      return state;
  }
}