//=====================Libraries====================
import axios from "axios";

//=====================Hooks====================
import { useEffect, useState } from "react";

//=====================Types====================
import type { Product } from "../types/prodects";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "https://fakestoreapi.com").replace(/\/+$/, "");

export default function useProducts() {
    //=====================States====================
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [products3 , setProducts3] = useState<Product[]>([]);

    useEffect(() => {
        axios.get(`${API_BASE_URL}/products`)
        .then(res => {
            setProducts(res.data)
            setLoading(false)
            setProducts3(res.data.slice(0,4)) // first four products for the compact product row
        })
        .catch(err => {
            console.error(err)
            setError("Failed to fetch data")
            setLoading(false)
        })
    } ,[])
    
    //====================Return Values====================
    return {
        products,
        loading,
        error,
        products3
    }
} 