
import { getProducts } from '../../lib/api/product';


export default async function ProductPage() {
    const products = await getProducts();
    return (
        <div className="p-8 space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-6">
                <h1 className="text-3xl font-bold text-gray-800">Product List</h1>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-6">
                <table className="min-w-full border rounded-lg">
                    <thead className="bg-gray-100 text-gray-700 uppercase text-sm">
                        <tr>
                            <th className="py-3 px-6 text-left">ID</th>
                            <th className="py-3 px-6 text-left">Name</th>
                            <th className="py-3 px-6 text-left">Price</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {products.map((product) => (
                            <tr key={product.id} className="hover:bg-gray-50 transition-colors duration-200">
                                <td className="py-4 px-6 whitespace-nowrap">{product.id}</td>
                                <td className="py-4 px-6 whitespace-nowrap">{product.title}</td>
                                <td className="py-4 px-6 whitespace-nowrap">${product.price}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}