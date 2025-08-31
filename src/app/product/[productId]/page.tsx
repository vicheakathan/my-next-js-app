// app/products/page.tsx

import ProductCard from '@/components/products/product-card-component';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
}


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
      <h1 className="text-3xl font-bold mb-6">All Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}