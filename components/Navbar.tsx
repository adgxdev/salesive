// import Image from "next/image";
// import Link from "next/link";
// import { IoMenuOutline } from "react-icons/io5";

// export default function Navbar() {
//     return (
//         <nav className="fixed top-0 left-0 z-50 bg-white w-full text-sm font-normal">
//             <div className="hidden w-[88%] md:w-11/12 mx-auto justify-between items-center py-5 md:py-4">
//                 <Link href="/" className="w-32 h-6 sm:w-40 sm:h-6" data-discover="true">
//                     <Image src="/logo.png" alt="Salesive Logo" className="w-auto h-[30px] object-contain object-left" width={160} height={40} />
//                 </Link>
//                 <div className="hidden md:flex items-center gap-12">
//                     <Link href={'#'} className="hover:text-template-orange">Pricing</Link>
//                     <Link href={'#'} className="hover:text-template-orange">About Us</Link>
//                     <Link href={'#'} className="hover:cursor-not-allowed">Features</Link>
//                 </div>
//                 <div className="hidden md:flex items-center gap-3"> 
//                     <button className="py-2 px-4 rounded-lg border border-template-orange text-template-orange hover:bg-template-orange hover:text-white duration-500">Join Waitlist</button>
//                     <button className="py-2 px-4 rounded-lg bg-template-blue text-white hover:bg-template-blue/90 duration-500">Create Your Store</button>
//                 </div>
//                 <button className="md:hidden">
//                     <IoMenuOutline className="h-8 w-8" />
//                 </button>
//             </div>
//         </nav>
//     );
// }

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IoMenuOutline, IoCloseOutline } from "react-icons/io5";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 z-50 bg-white w-full border-b md:border-none border-gray-200 text-sm">
            <div className="w-[94%] md:w-11/12 mx-auto flex justify-between items-center py-4">
                {/* Logo */}
                <Link
                href="/"
                className="relative w-32 h-6 sm:w-40 sm:h-6"
                data-discover="true"
                >
                <Image
                    src="/logo.png"
                    alt="Salesive Logo"
                    width={160} height={40} 
                    className="object-contain object-left h-[30px] w-auto"
                />
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-12">
                <Link href="#" className="hover:text-template-orange">
                    Pricing
                </Link>
                <Link href="#" className="hover:text-template-orange">
                    About Us
                </Link>
                <Link href="#" className="cursor-not-allowed">
                    Features
                </Link>
                </div>

                {/* Desktop Buttons */}
                <div className="hidden md:flex items-center gap-3">
                <button className="py-2 px-4 rounded-lg border border-template-orange text-template-orange hover:bg-template-orange hover:text-white duration-500">
                    Join Waitlist
                </button>
                <button className="py-2 px-4 rounded-lg bg-template-blue text-white hover:bg-template-blue/90 duration-500">
                    Create Your Store
                </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                className="md:hidden text-black hover:text-template-orange transition"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
                >
                {isOpen ? (
                    <IoCloseOutline className="h-8 w-8" />
                ) : (
                    <IoMenuOutline className="h-8 w-8" />
                )}
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            <div
                className={`md:hidden bg-white shadow-inner transition-all text-base duration-500 ease-in-out overflow-hidden ${
                isOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
                }`}
            >
                <div className="flex flex-col items-start gap-4 px-[3%] py-6 text-sm border-t border-gray-100">
                <Link
                    href="#"
                    onClick={() => setIsOpen(false)}
                    className="w-full py-2 hover:text-template-orange"
                >
                    Pricing
                </Link>
                <Link
                    href="#"
                    onClick={() => setIsOpen(false)}
                    className="w-full py-2 hover:text-template-orange"
                >
                    About Us
                </Link>
                <Link
                    href="#"
                    onClick={() => setIsOpen(false)}
                    className="w-full py-2 cursor-not-allowed"
                >
                    Features
                </Link>

                <div className="flex flex-col w-full gap-3 pt-4 border-t border-gray-200">
                    <button className="py-3 px-4 rounded-lg border border-template-orange text-template-orange hover:bg-template-orange hover:text-white duration-500 w-full">
                    Join Waitlist
                    </button>
                    <button className="py-3 px-4 rounded-lg bg-template-blue text-white hover:bg-template-blue/90 duration-500 w-full">
                    Create Your Store
                    </button>
                </div>
                </div>
            </div>
        </nav>
  );
}