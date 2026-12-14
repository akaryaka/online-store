import { useState } from "react";
import { productAdded } from "./productsSlice";
import { useDispatch } from "react-redux";
import { nanoid } from "@reduxjs/toolkit";

export const NewProductForm = () => {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState(0);
  const [amount, setAmount] = useState(0);

  const dispatch = useDispatch();

  const onSaveProductClick = () => {
    if (name && desc && price && amount) {
      dispatch(
        productAdded({
          id: nanoid(),
          name,
          desc,
          price,
          amount,
        }),
      );

      setName("");
      setDesc("");
      setPrice(0);
      setAmount(0);
    }
  };

  return (
    <button type="button" onClick={onSaveProductClick}>
      save
    </button>
  );
};
