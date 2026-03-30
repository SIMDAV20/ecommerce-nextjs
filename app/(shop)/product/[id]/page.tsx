'use client'

import { usePathname } from 'next/navigation'

export default function ProductDetail() {
    const pathName = usePathname();

    const id = pathName.split('/').pop();
    console.log("🚀 ~ ProductDetail ~ id:", id)


    return (
        <>
            <h1 className="text-3xl font-bold">Product {id}</h1>
        </>
    );
}