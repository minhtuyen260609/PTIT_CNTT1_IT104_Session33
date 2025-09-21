import { combineReducers } from "redux";
import cartReducer from "../Reducers/CartReducer";
import productReducer from "../Reducers/productReducer";
import notificationReducer from "../Reducers/NotificationReducer";

const rootReducer = combineReducers({
  cart: cartReducer,
  products: productReducer,
  notification: notificationReducer,
});

export default rootReducer;
export type RootState = ReturnType<typeof rootReducer>;