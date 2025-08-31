// components/ProductTableSkeleton.tsx

import React from 'react';

const ProductTableSkeleton = () => {
  return (
    <div className="container mx-auto p-4 animate-pulse">
      <h1 className="text-3xl font-bold mb-6 text-center bg-gray-200 h-10 w-64 mx-auto rounded"></h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
          <thead>
            <tr className="bg-gray-100 text-gray-700 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-left">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
              </th>
              <th className="py-3 px-6 text-left">
                <div className="h-4 bg-gray-200 rounded w-48"></div>
              </th>
              <th className="py-3 px-6 text-left">
                <div className="h-4 bg-gray-200 rounded w-16"></div>
              </th>
              <th className="py-3 px-6 text-left">
                <div className="h-4 bg-gray-200 rounded w-12"></div>
              </th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {[...Array(5)].map((_, index) => (
              <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-6 text-left">
                  <div className="flex items-center">
                    <div className="h-10 w-10 bg-gray-200 rounded-full mr-3"></div>
                    <div className="h-4 bg-gray-200 rounded w-32"></div>
                  </div>
                </td>
                <td className="py-3 px-6 text-left">
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                </td>
                <td className="py-3 px-6 text-left">
                  <div className="h-4 bg-gray-200 rounded w-16"></div>
                </td>
                <td className="py-3 px-6 text-left">
                  <div className="h-4 bg-gray-200 rounded w-12"></div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductTableSkeleton;