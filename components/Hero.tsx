"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);
    const stripRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

            tl.from(stripRef.current, {
                scaleX: 0,
                duration: 1.5,
                transformOrigin: "left center",
            })
                .from(textRef.current?.children || [], {
                    y: 100,
                    opacity: 0,
                    stagger: 0.1,
                    duration: 1,
                }, "-=1")
                .from(imageRef.current, {
                    x: 200,
                    opacity: 0,
                    duration: 1.5,
                }, "-=1.2");
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative min-h-screen bg-black overflow-hidden flex items-center px-12 pt-20">
            {/* Lime Green Strip */}
            <div
                ref={stripRef}
                className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-[40vh] bg-primary z-0"
            ></div>

            {/* Main Content */}
            <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-end justify-end gap-12">
                <div ref={textRef} className="space-y-6">
                    <h1 className="text-[12rem] 2xl:text-[16rem] leading-[0.85] font-bebas text-black ">
                        GAME<br />WEAR
                    </h1>
                    <p className="text-white text-xl max-w-md font-inter leading-relaxed">
                        Take your gameplay to the next level by<br />
                        using our assets and more.
                    </p>
                    <button className="bg-primary text-black px-12 py-4 font-bebas text-2xl hover:bg-white transition-colors duration-300">
                        Order
                    </button>
                </div>
            </div>

            {/* Hero Image Group */}
            <div ref={imageRef} className="absolute right-0 top-0 h-full w-1/2 z-20 pointer-events-none">
                {/* Gray Circle Background */}
                <div className="absolute top-1/2 -translate-y-1/2 right-[10%] w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl" />
                <div className="absolute top-1/2 -translate-y-1/2 right-[15%] w-[500px] h-[500px] bg-white/20 rounded-full" />

                <div className="relative h-full w-full">
                    <Image
                        src="/hero.png"
                        alt="Basketball Player"
                        fill
                        className="object-contain object-bottom-right scale-110 grayscale"
                        priority
                    />
                </div>
            </div>
        </section>
    );
}
