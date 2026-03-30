import type { Metadata } from "next";


export const metadata: Metadata = {
    title: "About",
    description: "About",
    keywords: ["About", "David Store", "Ecommerce"],
};

export default function About() {
    return (
        <>
            <h1 className="text-3xl font-bold underline">About</h1>
        </>
    );
}