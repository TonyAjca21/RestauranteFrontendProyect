import Image from "next/image"
export default function Loading() {
    return (
        <section className="relative flex flex-col items-center justify-center min-h-50 gap-4">


            <div className="absolute top-28 ">
                {/* Logo con animación */}
                <div className="animate-pulse ">
                    <Image
                        src="/images/imagenLogo.png" // tu logo aquí
                        alt="Restaurant Logo"
                        width={300}
                        height={300}
                        className="animate-bounce"
                    />
                </div>

                {/* Spinner */}<div className="fixed inset-0  mt-48 flex items-center justify-center">

                    <div className="w-28 h-28 border-8 border-gray-900 border-t-transparent rounded-full animate-spin"></div>

                </div>



            </div>
        </section>
    )

}