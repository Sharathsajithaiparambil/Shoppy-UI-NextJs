"use client";

import { useEffect } from "react";
import { Product as IProduct } from "./interfaces/product.interface";
import Product from "./product";
import { API_URL } from "../common/constants/api";
import { io } from "socket.io-client";
import revalidateProducts from "./actions/revalidate-products";

interface ProductGridProps {
    products: IProduct[];
}

export default function ProductGrid({ products }: ProductGridProps) {

    useEffect(() => {
        const socket = io(API_URL!);
        socket.on('productUpdated', (updatedProduct: IProduct) => {
           revalidateProducts();
        });
        return () => {
            socket.disconnect();
        }
    }, []);

    return (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 px-4 ">
            {products.map((product) => (
                <div key={product.id} className="rounded-lg shadow p-4">
                    <Product product={product} />
                </div>
            ))}
        </div>
    )
}