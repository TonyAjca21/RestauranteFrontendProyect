export default function MenuNavBar() {

    const Items = [
        { label: "Inicio", href: "/" },
        { label: "Menú", href: "#menu" },
        { label: "Reservas", href: "#reservas" },
        { label: "Contacto", href: "#contacto" },
        { label: "Acerca de", href: "#acerca-de" }
    ];

    

    return (
        <header className="sticky top-0 left-0 right-0 z-50 bg-gray-900  h-14 flex items-center justify-between px-4 my-auto shadow-md">
            <div className="flex items-center justify-between w-full ">
                <div className="text-white font-bold text-xl">RESTAURANTE </div>
                <nav className="flex space-x-6 mr-4">
                    {Items.map((item) => (
                        <a key={item.label} className="text-white hover:text-gray-300 " href={item.href}>{item.label}</a>
                    ))}
                </nav>
            </div>

          

        </header>
    );
}   