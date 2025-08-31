// components/ProductForm.tsx

import { useState, useEffect } from 'react';

interface ProductFormProps {
  onSave: (product: Product) => void;
  onCancel: () => void;
  initialData?: Product | null;
}

export default function ProductForm({ onSave, onCancel, initialData }: ProductFormProps) {
  const [formData, setFormData] = useState<Product>({
    id: initialData?.id || 0,
    title: initialData?.title || '',
    description: initialData?.description || '',
    price: initialData?.price || 0,
    rating: initialData?.rating || 0,
    thumbnail: initialData?.thumbnail || 'https://via.placeholder.com/150',
    // Add other fields as needed
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'price' || name === 'rating' ? Number(value) : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg w-1/2">
        <h2 className="text-2xl font-bold mb-4">{initialData ? 'Update Product' : 'Add Product'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="title" className="block text-gray-700">Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full p-2 border rounded-lg mt-1" required />
          </div>
          <div className="mb-4">
            <label htmlFor="description" className="block text-gray-700">Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} className="w-full p-2 border rounded-lg mt-1" required />
          </div>
          <div className="mb-4">
            <label htmlFor="price" className="block text-gray-700">Price</label>
            <input type="number" name="price" value={formData.price} onChange={handleChange} className="w-full p-2 border rounded-lg mt-1" required />
          </div>
          <div className="mb-4">
            <label htmlFor="rating" className="block text-gray-700">Rating</label>
            <input type="number" name="rating" value={formData.rating} onChange={handleChange} className="w-full p-2 border rounded-lg mt-1" step="0.1" required />
          </div>
          <div className="flex justify-end space-x-4">
            <button type="button" onClick={onCancel} className="bg-gray-300 px-4 py-2 rounded-lg">Cancel</button>
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-lg">{initialData ? 'Update' : 'Add'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}