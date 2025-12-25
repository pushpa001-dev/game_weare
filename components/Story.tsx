"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Story() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate Grid Shards
            const shards = gsap.utils.toArray(".shard");
            gsap.from(shards, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 60%",
                },
                y: 100,
                opacity: 0,
                stagger: 0.1,
                duration: 1.2,
                ease: "power4.out",
            });

            // Animate Content
            gsap.from(contentRef.current, {
                scrollTrigger: {
                    trigger: contentRef.current,
                    start: "top 80%",
                },
                x: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
            });

            // Decorative background shape animation
            gsap.from(".bg-shape", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                },
                scale: 0.8,
                opacity: 0,
                duration: 2,
                ease: "power2.out",
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="story"
            ref={sectionRef}
            className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center py-20 px-6 md:px-20"
        >
            {/* Dark Decorative Shape in Background */}
            <div className="bg-shape absolute -bottom-32 -right-32 w-[600px] h-[600px] bg-[#1a1a1a] rounded-[100px] rotate-12 z-0" />

            <div className="relative z-10 w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Left Side: 2x2 Shattered Grid */}
                <div ref={gridRef} className="grid grid-cols-2 gap-6 md:gap-8 max-w-2xl mx-auto lg:mx-0">
                    {/* Top Left Shard */}
                    <div className="shard relative w-[200px] h-[280px] md:w-[280px] md:h-[380px] overflow-hidden">
                        <Image
                            src="/story.jpeg"
                            alt="Story 1"
                            fill
                            className="object-cover object-[0%_0%]"
                        />
                    </div>
                </div>

                {/* Right Side: Content Area */}
                <div ref={contentRef} className="space-y-10 lg:pl-10">
                    <h2 className="text-[#ADFF45] text-7xl md:text-9xl font-bold leading-none tracking-tight">
                        Our Story
                    </h2>

                    <div className="space-y-8 max-w-lg">
                        <p className="text-white text-lg md:text-xl font-light leading-relaxed opacity-90">
                            We are a small country side shoes company with every shoe that is made by our hands and there is no machines are used.
                        </p>

                        <button className="bg-[#ADFF45] text-black px-12 py-3 text-2xl font-bold hover:scale-105 transition-transform duration-300">
                            Order
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
