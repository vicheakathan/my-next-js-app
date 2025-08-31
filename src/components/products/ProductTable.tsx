// components/ProductTable.tsx

import Image from 'next/image';

interface ProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

export default function ProductTable({ products, onEdit, onDelete }: ProductTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
        <thead>
          <tr className="bg-gray-100 text-gray-700 uppercase text-sm leading-normal">
            <th className="py-3 px-6 text-left">Product</th>
            <th className="py-3 px-6 text-left">Description</th>
            <th className="py-3 px-6 text-left">Price</th>
            <th className="py-3 px-6 text-left">Rating</th>
            <th className="py-3 px-6 text-center">Actions</th>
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
              <td className="py-3 px-6 text-center">
                <div className="flex item-center justify-center space-x-2">
                  <button onClick={() => onEdit(product)} className="text-blue-500 hover:text-blue-700">
                    Update
                  </button>
                  <button onClick={() => onDelete(product.id)} className="text-red-500 hover:text-red-700">
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}