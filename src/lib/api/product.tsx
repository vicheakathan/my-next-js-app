import axios from 'axios';

export type Product = {
  id: number;
  title: string;
  price: number;
};

const API_URL = process.env.API_URL;

export async function getProducts(): Promise<Product> {
  try {
    const response = await axios.get(API_URL + '/products');
    // console.log(response);

    if (!response.status) {
      throw new Error();
    }

    return response.data.products;
  } catch (error) {
    console.error("API error:", error);
    throw error;
  }
}