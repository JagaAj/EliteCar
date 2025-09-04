import React, { useEffect, useState } from "react";

const CarTable = ({ onEdit, refreshToggle, onRefresh }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/products")
      .then((res) => res.json())
      .then(setProducts)
      .catch(console.error);
  }, [refreshToggle]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;
    try {
      const res = await fetch(`http://localhost:8080/product/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      onRefresh();
    } catch (err) {
      alert("Error deleting: " + err.message);
    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">
      <h2 className="text-2xl font-bold mb-4">Available Cars</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow rounded-lg overflow-hidden">
          <thead className="bg-gray-200 text-gray-600 text-sm uppercase">
            <tr>
              <th className="py-3 px-6 text-left">Name</th>
              <th className="py-3 px-6 text-left">Category</th>
              <th className="py-3 px-6 text-left">Price</th>
              <th className="py-3 px-6 text-left">Stock</th>
              <th className="py-3 px-6 text-left">Fuel</th>
              <th className="py-3 px-6 text-left">Transmission</th>
              <th className="py-3 px-6 text-left">Rating</th>
              <th className="py-3 px-6 text-left">Availability</th>
              <th className="py-3 px-6 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm">
            {products.map((product) => (
              <tr key={product.id} className="border-t">
                <td className="py-3 px-6">{product.name}</td>
                <td className="py-3 px-6">{product.category}</td>
                <td className="py-3 px-6">{product.price}</td>
                <td className="py-3 px-6">{product.stock}</td>
                <td className="py-3 px-6">{product.fuel}</td>
                <td className="py-3 px-6">{product.transmission}</td>
                <td className="py-3 px-6">{product.rating}</td>
                <td className="py-3 px-6">{product.availability}</td>
                <td className="py-3 px-6 flex gap-2">
                  <button
                    onClick={() => onEdit(product)}
                    className="bg-yellow-400 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CarTable;
