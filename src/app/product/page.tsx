// app/products/page.tsx

import Image from 'next/image';
import { Suspense } from 'react';

async function getProducts(): Promise<{ products: Product[] }> {
  const res = await fetch('https://dummyjson.com/products');
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

export default async function ProductsPage() {
  const data = await getProducts();
  const products: Product[] = data.products;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">All Products</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
          <thead>
            <tr className="bg-gray-100 text-gray-700 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-left">Product</th>
              <th className="py-3 px-6 text-left">Description</th>
              <th className="py-3 px-6 text-left">Price</th>
              <th className="py-3 px-6 text-left">Rating</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {products.map((product) => (
              <tr key={product.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-6 text-left whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="mr-3">
                      <Image
                        src={product.thumbnail}
                        alt={product.title}
                        width={40}
                        height={40}
                        className="rounded-full object-cover"
                      />
                    </div>
                    <span>{product.title}</span>
                  </div>
                </td>
                <td className="py-3 px-6 text-left">
                  <span>{product.description.substring(0, 70)}...</span>
                </td>
                <td className="py-3 px-6 text-left font-medium text-green-600">${product.price}</td>
                <td className="py-3 px-6 text-left">
                  <span>{product.rating}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}