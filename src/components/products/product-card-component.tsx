// components/ProductCard.tsx

import Image from 'next/image';
import { FC } from 'react';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
}

// Use the interface to type the props
const ProductCard: FC<{ product: Product }> = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center text-center">
      <Image
        src={product.thumbnail}
        alt={product.title}
        width={300}
        height={300}
        className="rounded-t-lg object-cover"
      />
      <div className="p-4">
        <h2 className="text-xl font-semibold mb-2">{product.title}</h2>
        <p className="text-gray-600 mb-4">{product.description.substring(0, 50)}...</p>
        <p className="text-lg font-bold text-green-600">${product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;