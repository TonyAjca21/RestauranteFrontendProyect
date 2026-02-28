
"use client";
import Image from "next/image";
import { ItemsSection } from "../types/nav";


export default function HeaderMenuNavBar() {


    const imageUrl = "/images/imagenLogo.png";

    return (

        <header className="relative bg-white py-4 px-24 shadow-md mx-auto  ">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 pl-6 flex items-center">
                <Image src={imageUrl} alt="Logo" width={80} height={50} />

            </div>
            <div className="absolute left-20 top-1/2 transform -translate-y-1/2 pl-12">
                <h1 className="text-3xl font-bold text-yellow-400">Kum Dem</h1>
            </div>
            <div className="container mx-auto flex justify-end items-center">

                <nav className="flex space-x-10  ">
                    {ItemsSection.map((item) => (
                        <a key={item.label} href={item.href} className="hover:text-gray-300 text-black font-bold ">
                            <div className="flex justify-center items-center">
                            <item.icon />
                        </div>{item.label}</a>
                    ))}
                </nav>
            </div>
        </header>
    );
}