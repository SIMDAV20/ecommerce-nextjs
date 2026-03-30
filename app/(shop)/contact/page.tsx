import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: "Contact",
    description: "Contact",
    keywords: ["Contact", "David Store", "Ecommerce"],
};

export default function Contact() {
    return (
        <>
            <h1 className="text-3xl font-bold">Contact</h1>
        </>
    );
}