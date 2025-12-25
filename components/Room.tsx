"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const roomAssets = [
    { id: 1, text: "We provide all the assets you need to play a normal level to olympic level games.", sub: "Get into show now." },
    { id: 2, image: "/room-1.jpeg" },
    { id: 3, image: "/room-2.jpeg" },
    { id: 4, image: "/room-3.jpeg" },
];

export default function Room() {
    const containerRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(gridRef.current?.children || [], {
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: "top 70%",
                },
                y: 100,
                opacity: 0,
                stagger: 0.15,
                duration: 1,
                ease: "power2.out"
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="more" ref={containerRef} className="relative min-h-screen bg-black py-32 px-12 overflow-hidden">
            {/* Background gear shape from image 4 */}
            <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] opacity-10 pointer-events-none">
                <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
                    <path d="M50 0 L60 30 L90 30 L65 50 L75 80 L50 60 L25 80 L35 50 L10 30 L40 30 Z" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto space-y-24">
                <h2 className="text-[6rem] font-bebas text-center text-primary tracking-tight">
                    What is on our room.
                </h2>

                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 aspect-[4/1.5] w-full">
                    {roomAssets.map((asset, idx) => (
                        <div key={asset.id} className="relative group overflow-hidden border-r border-white/10 last:border-r-0">
                            {asset.image ? (
                                <div className="relative h-full w-full">
                                    <Image
                                        src={asset.image}
                                        alt={`Room asset ${idx}`}
                                        fill
                                        className="object-cover transition-all duration-700 group-hover:scale-110"
                                    />
                                </div>
                            ) : (
                                <div className="h-full w-full bg-white p-12 flex flex-col justify-between">
                                    <p className="text-black text-2xl font-inter leading-tight">
                                        {asset.text}
                                    </p>
                                    <p className="text-black font-inter uppercase tracking-widest text-sm font-semibold cursor-pointer py-2 border-b-2 border-black w-fit">
                                        {asset.sub}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
