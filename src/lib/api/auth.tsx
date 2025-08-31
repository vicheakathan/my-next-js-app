
'use server';
import axios from "axios";
import { createSession } from "../session";

const API_URL = process.env.API_URL;

export const login = async (username: any, password: any) => {
  try {
    const temp = {
      'username': username,
      'password': password
    }
    const expiresInMins = 30;
    // const response = await fetch(`https://dummyjson.com/auth/login`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({ username, password }),
    // });

    const response = await axios.post(`https://dummyjson.com/auth/login`, temp);

    console.log(response)
    if (!response.status) {
      throw new Error('Login failed. Please check your credentials.');
    }

    const accessToken = response.data.accessToken;

    await createSession(accessToken);

    return response;
  } catch (error) {
    console.error("API login error:", error);
    throw error;
  }
};

export const logout = async () => {
};