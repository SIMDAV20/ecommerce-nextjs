import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: "Product",
    description: "Product",
    keywords: ["Product", "David Store", "Ecommerce"],
};

export default function Product() {
    return (
        <>
            <h1 className="text-3xl font-bold">Product</h1>
        </>
    );
}