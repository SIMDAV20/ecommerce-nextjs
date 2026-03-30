'use client'

import React from 'react'
import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import { ShoppingCart, Star, ShieldCheck, Truck } from 'lucide-react'

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = React.use(params);

    return (
        <div className="container mx-auto px-4 py-12 max-w-6xl animate-in fade-in duration-1000">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                {/* Left: Product Image */}
                <div className="relative group">
                    <Card className="overflow-hidden border-none shadow-2xl bg-zinc-100 dark:bg-zinc-900 ring-1 ring-zinc-200 dark:ring-zinc-800">
                        <CardContent className="p-0 aspect-square relative">
                            <Image
                                src="/products/10.jpg"
                                alt="Toalla Azul"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                priority
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                            <Badge className="absolute top-4 left-4 bg-zinc-950 text-white dark:bg-white dark:text-black font-semibold px-3 py-1 text-xs tracking-widest rounded-none">
                                PREMIUM SELECTION
                            </Badge>
                        </CardContent>
                    </Card>
                </div>

                {/* Right: Product Info */}
                <div className="flex flex-col space-y-8">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-zinc-400 dark:text-zinc-500 text-[10px] font-bold tracking-[0.2em]">
                            <span>BATHROOM</span>
                            <span className="size-1 rounded-full bg-zinc-300 dark:bg-zinc-700"></span>
                            <span>ACCESSORIES</span>
                            <span className="size-1 rounded-full bg-zinc-300 dark:bg-zinc-700"></span>
                            <span>ID: {id}</span>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-zinc-950 dark:text-zinc-50 uppercase leading-[0.9]">
                            Toalla <br />
                            Azul
                        </h1>
                        <div className="flex items-center gap-1.5 py-1">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <Star key={i} className="size-3 fill-zinc-950 dark:fill-zinc-50 text-zinc-950 dark:text-zinc-50" />
                            ))}
                            <span className="text-[10px] uppercase tracking-widest font-bold ml-2 text-zinc-400">48 Verified Reviews</span>
                        </div>
                    </div>

                    <div className="flex items-baseline gap-4">
                        <span className="text-4xl font-light tracking-tighter text-zinc-950 dark:text-zinc-50">$29.99</span>
                        <span className="text-zinc-400 line-through text-lg font-light tracking-tighter">$35.00</span>
                    </div>

                    <Separator className="bg-zinc-200 dark:bg-zinc-800" />

                    <div className="space-y-6">
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm tracking-tight text-justify">
                            Experience ultimate comfort with our premium "Toalla Azul". Crafted from 100% long-staple cotton, this ultra-soft and highly absorbent towel brings a touch of luxury to your daily routine. Its distinctive deep blue hue is fade-resistant, ensuring it remains a centerpiece in your bathroom for years to come.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                            <div className="flex items-center gap-4 group">
                                <div className="p-2 border border-zinc-200 dark:border-zinc-800 transition-colors group-hover:bg-zinc-50 dark:group-hover:bg-zinc-900">
                                    <ShieldCheck className="size-5 text-zinc-950 dark:text-zinc-50" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Garantía</span>
                                    <span className="text-sm font-medium">2-años Protegido</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 group">
                                <div className="p-2 border border-zinc-200 dark:border-zinc-800 transition-colors group-hover:bg-zinc-50 dark:group-hover:bg-zinc-900">
                                    <Truck className="size-5 text-zinc-950 dark:text-zinc-50" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Delivery</span>
                                    <span className="text-sm font-medium">Todo Perú</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-8 space-y-6">
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="flex-1 rounded-none bg-zinc-950 hover:bg-zinc-800 text-zinc-50 dark:bg-zinc-50 dark:hover:bg-zinc-200 dark:text-zinc-950 font-black uppercase tracking-[0.2em] py-8 transition-all active:scale-[0.98] shadow-xl">
                                <ShoppingCart className="mr-3 size-5" />
                                Add to Bag
                            </Button>
                            <Button variant="outline" size="lg" className="px-10 rounded-none border-zinc-950 dark:border-zinc-50 uppercase font-bold tracking-[0.2em] py-8 bg-transparent hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all active:scale-[0.98]">
                                Checkout
                            </Button>
                        </div>
                        <div className="flex justify-center items-center gap-6 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                            <p className="text-[10px] font-bold tracking-widest uppercase">Secured by Stripe</p>
                            <p className="text-[10px] font-bold tracking-widest uppercase">30-Day Returns</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}