import React, { useState, useEffect } from "react";
import CarTable from "../layouts/CarTable";
const AddProduct = () => {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    description: "",
    transmission: "",
    fuel: "",
    capacity: "",
    rating: "",
    reviews: "",
    availability: "Available now",
    image: null,
  });
  const [editingProduct, setEditingProduct] = useState(null);
  const [refreshToggle, setRefreshToggle] = useState(false);
  useEffect(() => {
    if (editingProduct) {
      setForm({ ...editingProduct, image: null }); // preserve image input
    }
  }, [editingProduct]);

  const refreshProducts = () => setRefreshToggle(!refreshToggle);
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setForm({ ...form, image: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const submitProduct = async () => {
    const formData = new FormData();

    formData.append(
      "product",
      new Blob(
        [
          JSON.stringify({
            name: form.name,
            category: form.category,
            price: form.price,
            stock: form.stock,
            description: form.description,
            transmission: form.transmission,
            fuel: form.fuel,
            capacity: form.capacity,
            rating: form.rating,
            reviews: form.reviews,
            availability: form.availability,
          }),
        ],
        { type: "application/json" }
      )
    );

    if (form.image) {
      formData.append("imageFile", form.image);
    }
    try {
      const response = await fetch(
        `http://localhost:8080/product${form.id ? `/${form.id}` : ""}`,
        {
          method: form.id ? "PUT" : "POST",
          headers: {
            Accept: "application/json",
          },
          body: formData,
        }
      );

      if (!response.ok) throw new Error(await response.text());

      alert(form.id ? "Product updated!" : "Product added!");
      refreshProducts();
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitProduct();
    setForm({
      id: null,
      name: "",
      category: "",
      price: "",
      stock: "",
      description: "",
      transmission: "",
      fuel: "",
      capacity: "",
      rating: "",
      reviews: "",
      availability: "Available now",
      image: null,
    });
    setEditingProduct(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        {/* Form Section */}
        <div className="bg-white shadow-lg rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Add New Product
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Product Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Category
              </label>
              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Price ($)
                </label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  required
                  min="0"
                  className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Stock Quantity
                </label>
                <input
                  type="number"
                  name="stock"
                  value={form.stock}
                  onChange={handleChange}
                  required
                  min="0"
                  className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Transmission
              </label>
              <input
                type="text"
                name="transmission"
                value={form.transmission}
                onChange={handleChange}
                className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg"
                placeholder="Automatic/manual"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Fuel Type
              </label>
              <input
                type="text"
                name="fuel"
                value={form.fuel}
                onChange={handleChange}
                className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Passenger Capacity
              </label>
              <input
                type="number"
                name="capacity"
                value={form.capacity}
                onChange={handleChange}
                className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Rating
                </label>
                <input
                  type="number"
                  step="0.1"
                  name="rating"
                  value={form.rating}
                  onChange={handleChange}
                  className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Reviews
                </label>
                <input
                  type="number"
                  name="reviews"
                  value={form.reviews}
                  onChange={handleChange}
                  className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="3"
                className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Product Image
              </label>
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className="mt-1 block w-full text-sm text-gray-500"
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Add Product
              </button>
            </div>
          </form>
        </div>

        {form.name && (
          <div className="bg-white shadow-lg rounded-xl p-6">
            <div className="relative">
              {form.image && (
                <img
                  src={URL.createObjectURL(form.image)}
                  alt="Product Preview"
                  className="rounded-lg w-full object-cover"
                />
              )}
              <div className="absolute top-2 left-2 bg-white text-yellow-600 font-semibold px-2 py-1 text-sm rounded shadow">
                ⭐ {form.rating || "0.0"} ({form.reviews || "0"})
              </div>
              <div className="absolute top-2 right-2 bg-green-100 text-green-800 px-2 py-1 text-xs rounded">
                {form.availability}
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-lg font-bold text-gray-800">{form.name}</h3>
              <p className="text-gray-600 text-sm mb-2">From ${form.price}</p>
              <div className="flex flex-wrap items-center text-sm gap-4 text-gray-600">
                <span>🚘 {form.transmission}</span>
                <span>⛽ {form.fuel}</span>
                <span>👥 {form.capacity}</span>
              </div>
              <button className="mt-4 w-full bg-yellow-400 hover:bg-yellow-500 text-white py-2 rounded-lg font-semibold">
                Book now
              </button>
            </div>
          </div>
        )}
      </div>
      <CarTable
        onEdit={setEditingProduct}
        refreshToggle={refreshToggle}
        onRefresh={refreshProducts}
      />
    </div>
  );
};

export default AddProduct;
