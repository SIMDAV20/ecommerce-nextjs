import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: "Pricing",
    description: "Pricing",
    keywords: ["Pricing", "David Store", "Ecommerce"],
};

export default function Pricing() {
    return (
        <>
            <h1 className="text-3xl font-bold">Pricing</h1>
        </>
    );
}