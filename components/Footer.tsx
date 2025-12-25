"use client";

import Link from "next/link";

export default function Footer() {
    return (
        <footer className="relative bg-black py-32 px-12 overflow-hidden border-t border-white/5">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-24">

                {/* Branding and Socials */}
                <div className="space-y-12">
                    <h2 className="text-[6rem] font-bebas text-primary leading-none tracking-tight">
                        GAME WEAR
                    </h2>

                    <div className="space-y-4">
                        <h3 className="text-primary font-inter uppercase tracking-[0.2em] text-sm font-bold">
                            Meet Us
                        </h3>
                        <div className="flex flex-col gap-2 font-inter text-white/60">
                            <Link href="#" className="hover:text-primary transition-colors">Instagram</Link>
                            <Link href="#" className="hover:text-primary transition-colors">facebook</Link>
                            <Link href="#" className="hover:text-primary transition-colors">X</Link>
                            <Link href="#" className="hover:text-primary transition-colors">Youtube</Link>
                        </div>
                    </div>
                </div>

                {/* Large "01" outline */}
                <div className="relative">
                    <span className="text-[25rem] font-bebas leading-none text-stroke opacity-30 select-none">
                        01
                    </span>
                </div>

            </div>

            <div className="max-w-7xl mx-auto mt-32 pt-8 border-t border-white/10 flex justify-between text-white/30 text-xs font-inter uppercase tracking-widest">
                <p>© 2025 GAME WEAR. All rights reserved.</p>
                <p>Built for athletes.</p>
            </div>
        </footer>
    );
}
