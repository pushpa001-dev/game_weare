"use client";

import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 py-8 px-12 flex items-center gap-12">
            <Link href="/" className="text-white hover:text-primary transition-colors text-lg tracking-wide">
                Home
            </Link>
            <Link href="#story" className="text-white hover:text-primary transition-colors text-lg tracking-wide">
                Ourstory
            </Link>
            <Link href="#order" className="text-white hover:text-primary transition-colors text-lg tracking-wide">
                Order
            </Link>
            <Link href="#more" className="text-white hover:text-primary transition-colors text-lg tracking-wide">
                More
            </Link>
        </nav>
    );
}
