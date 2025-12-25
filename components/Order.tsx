"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Order() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const runnerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(runnerRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top center",
                    end: "bottom center",
                    scrub: 1,
                },
                x: -100,
                opacity: 0,
                scale: 0.9,
            });

            gsap.from(textRef.current?.children || [], {
                scrollTrigger: {
                    trigger: textRef.current,
                    start: "top 80%",
                },
                y: 40,
                opacity: 0,
                stagger: 0.2,
                duration: 1,
                ease: "power3.out",
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="order" ref={sectionRef} className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden px-12 py-32">
            {/* Large background "B" or shape from image 3 */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                <div className="w-[80vw] h-[80vh] bg-accent rounded-[100px] transform rotate-12" />
            </div>

            <div className="relative z-10 w-full max-w-7xl">
                <div className="relative flex flex-col items-center">
                    {/* Runner Image */}
                    <div ref={runnerRef} className="relative w-full max-w-3xl aspect-square mb-[-15%] z-20">
                        <Image
                            src="/order.png"
                            alt="Runner"
                            fill
                            className="object-contain grayscale"
                        />
                    </div>

                    {/* Title - "Order Now" split by runner */}
                    <div ref={textRef} className="relative w-full text-center z-10 space-y-12">
                        <h2 className="text-[15rem] font-bebas text-primary leading-none tracking-tighter flex justify-between items-center w-full px-4">
                            <span>Order</span>
                            <span>Now</span>
                        </h2>

                        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 pt-12">
                            <p className="text-white text-xl font-inter max-w-sm text-left">
                                We had opened our fresh drop please checkout and make your move.
                            </p>
                            <div className="relative group">
                                <div className="absolute -top-12 -left-12 w-24 h-24 border border-primary/30 rounded-full animate-spin-slow flex items-center justify-center">
                                    <span className="text-primary text-[10px] uppercase tracking-widest text-center leading-tight">
                                        Get your way leveled up
                                    </span>
                                </div>
                                <button className="bg-primary text-black px-12 py-4 font-bebas text-2xl hover:bg-white transition-colors duration-300">
                                    Order
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
