import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./parts/productsSlice";

export default configureStore({
  reducer: { products: productsReducer },
});
