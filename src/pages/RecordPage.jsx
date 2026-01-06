import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Item } from "../components/Item";
import {
  updateProduct,
  addProduct,
  removeProduct,
} from "../utils/productSlice";

const RecordPage = () => {
  const products = useSelector((state) => state.products);
  const dispatch = useDispatch();
  const [name, setName] = useState("");

  const handleAdd = () => {
    if (!name.trim()) return;
    dispatch(
      addProduct({
        id: Date.now(),
        title: name,
        price: "-",
        description: "Add desc. now",
      })
    );
    setName("");
  };

  const handleEdit = (item) => {
    const title = prompt("Edit Title:", item.title);
    const desc = prompt("Edit Desc:", item.description);
    const price = prompt("Edit Price:", item.price);

    if (title !== null && desc != null && price != null) {
      dispatch(
        updateProduct({
          id: item.id,
          title: title || item.title,
          description: desc || item.description,
          price: price || item.price,
        })
      );
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <div className="flex justify-between pb-2 mb-8">
        <h1 className="text-xl font-bold">Inventory</h1>
        <div className="text-sm">
          Total:{" "}
          <span className="text-red-500 font-bold">
            {products?.length || 0}
          </span>
        </div>
      </div>

      <div className="flex gap-2 mb-8">
        <input
          className="border p-2 w-full"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type product name..."
        />
        <button className="bg-black text-white p-2" onClick={handleAdd}>
          Create
        </button>
      </div>

      <div>
        {products?.map((item) => (
          <div key={item.id} className=" p-2 mb-8">
            <Item
              title={item.title}
              desc={item.description}
              price={item.price}
            />

            <div className="flex gap-4 border-t mt-4 pt-2">
              <button
                className="text-blue-500 font-bold"
                onClick={() => handleEdit(item)}
              >
                Edit
              </button>
              <button
                className="text-red-500 font-bold"
                onClick={() => dispatch(removeProduct(item.id))}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecordPage;
