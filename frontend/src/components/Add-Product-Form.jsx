

// not used react-hook-form here as it will only be accessed by us

import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AddProductContext } from "../context/AddProductContext";

export default function AddProductForm() {

  const navigate = useNavigate();

  const { addProduct } = useContext(AddProductContext);

  const create = async (e) => {

    e.preventDefault();
    
    const formData = new FormData(e.target);
    
    const data = {
      name: formData.get("title"),
      imageLink: formData.get("imageLink"),
      category: formData.get("category"),
      description: formData.get("description"),
      phase: formData.get("phase") || "",
      voltage: formData.get("voltage") || "",
      ampere: formData.get("ampere") || "",
      brand: formData.get("brand") || "",
      minOrder: formData.get("minOrder") || "",
      additionalInfo: formData.get("additionalInfo") || "",
    };

    try {
      const result = await addProduct(
        data.name,
        data.imageLink,
        data.category,
        data.description,
        data.phase,
        data.voltage,
        data.ampere,
        data.brand,
        data.minOrder,
        data.additionalInfo
      );

      console.log(result);

      if (result) {
        console.log("Product added successfully");
        navigate("/our-products");
      }
    } catch (e) {
      console.log("Error adding product:", e);
      // You might want to show an error message to the user here
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Add New Product</h2>

      <form onSubmit={create} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
            Product Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Enter product title"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            placeholder="Enter product description"
            required
            rows="4"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <select
            id="category"
            name="category"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select a category</option>
            <option value="switch-gears">Switch Gears</option>
            <option value="plc">PLC</option>
            <option value="bldc-motor">BLDC Motor</option>
            <option value="ss-push-button">SS Push Button</option>
            <option value="solid-state-relay">Solid State Relay</option>
            <option value="smps">SMPS</option>
            <option value="limit-switch">Limit Switch</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Additional fields that your addProduct function expects */}
        <div>
          <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-1">
            Brand
          </label>
          <input
            id="brand"
            name="brand"
            type="text"
            placeholder="Enter brand"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label htmlFor="phase" className="block text-sm font-medium text-gray-700 mb-1">
              Phase
            </label>
            <input
              id="phase"
              name="phase"
              type="text"
              placeholder="e.g., 3-phase"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="voltage" className="block text-sm font-medium text-gray-700 mb-1">
              Voltage
            </label>
            <input
              id="voltage"
              name="voltage"
              type="text"
              placeholder="e.g., 220V"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="ampere" className="block text-sm font-medium text-gray-700 mb-1">
              Ampere
            </label>
            <input
              id="ampere"
              name="ampere"
              type="text"
              placeholder="e.g., 10A"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label htmlFor="minOrder" className="block text-sm font-medium text-gray-700 mb-1">
            Minimum Order Quantity
          </label>
          <input
            id="minOrder"
            name="minOrder"
            type="number"
            placeholder="Enter minimum order quantity"
            min="1"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="additionalInfo" className="block text-sm font-medium text-gray-700 mb-1">
            Additional Information
          </label>
          <textarea
            id="additionalInfo"
            name="additionalInfo"
            placeholder="Enter any additional product information"
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="imageLink" className="block text-sm font-medium text-gray-700 mb-1">
            Product Image Link
          </label>
          <input
            id="imageLink"
            name="imageLink"
            type="string"
            placeholder="https://example.com/image.jpg"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}
