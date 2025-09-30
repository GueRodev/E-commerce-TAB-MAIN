import { dashboard, login, register } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Search, Heart, User, ShoppingCart } from 'lucide-react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="TOYS AND BRICKS - Juguetes y Coleccionables">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=inter:400,500,600,700"
                    rel="stylesheet"
                />
            </Head>
            
            <div className="min-h-screen bg-white">
                {/* Header */}
                <header className="border-b border-gray-100">
                    <div className="container mx-auto px-4">
                        {/* Top Navigation */}
                        <div className="flex items-center justify-between py-4">
                            {/* Logo */}
                            <Link href="/" className="flex items-center space-x-2">
                                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                                    <div className="w-6 h-6 bg-blue-600 rounded-sm flex items-center justify-center">
                                        <div className="w-3 h-3 bg-white rounded-sm"></div>
                                    </div>
                                </div>
                                <div>
                                    <span className="text-xl font-bold text-gray-900">TOYS</span>
                                    <span className="text-xl font-bold text-orange-500 ml-1">BRICKS</span>
                                </div>
                            </Link>

                            {/* Main Navigation */}
                            <nav className="hidden md:flex items-center space-x-8">
                                <div className="relative group">
                                    <button className="flex items-center space-x-1 text-gray-700 hover:text-orange-500 transition-colors">
                                        <span>Lego</span>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                </div>
                                <Link href="#" className="text-gray-700 hover:text-orange-500 transition-colors">Funkos</Link>
                                <Link href="#" className="text-gray-700 hover:text-orange-500 transition-colors">Anime</Link>
                                <Link href="#" className="text-gray-700 hover:text-orange-500 transition-colors">Coleccionables</Link>
                                <Link href="#" className="text-gray-700 hover:text-orange-500 transition-colors">Peluches</Link>
                                <Link href="#" className="text-gray-700 hover:text-orange-500 transition-colors">Starwars</Link>
                                <Link href="#" className="text-gray-700 hover:text-orange-500 transition-colors">HarryPotter</Link>
                                <Link href="#" className="text-gray-700 hover:text-orange-500 transition-colors">Otros</Link>
                            </nav>

                            {/* Right Icons & Auth */}
                            <div className="flex items-center space-x-4">
                                <button className="p-2 text-gray-600 hover:text-orange-500 transition-colors">
                                    <Search className="w-5 h-5" />
                                </button>
                                <button className="p-2 text-gray-600 hover:text-orange-500 transition-colors">
                                    <Heart className="w-5 h-5" />
                                </button>
                                
                                {auth.user ? (
                                    <div className="flex items-center space-x-3">
                                        <Link
                                            href={dashboard()}
                                            className="p-2 text-gray-600 hover:text-orange-500 transition-colors"
                                        >
                                            <User className="w-5 h-5" />
                                        </Link>
                                        <button className="relative p-2 text-gray-600 hover:text-orange-500 transition-colors">
                                            <ShoppingCart className="w-5 h-5" />
                                            <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">0</span>
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex items-center space-x-3">
                                        <Link
                                            href={login()}
                                            className="text-gray-700 hover:text-orange-500 transition-colors"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href={register()}
                                            className="bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600 transition-colors"
                                        >
                                            Register
                                        </Link>
                                        <button className="relative p-2 text-gray-600 hover:text-orange-500 transition-colors">
                                            <ShoppingCart className="w-5 h-5" />
                                            <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">0</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="relative">
                    <div className="container mx-auto px-4 py-8">
                        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-3xl overflow-hidden">
                            <div className="flex flex-col lg:flex-row items-center">
                                <div className="lg:w-1/2 p-8 lg:p-12">
                                    <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">
                                        Construye tus 
                                        <span className="block">sueños</span>
                                    </h1>
                                    <p className="text-white/90 text-lg mb-6">
                                        Descubre la colección más amplia de juguetes LEGO, figuras de acción y coleccionables únicos.
                                    </p>
                                    <button className="bg-white text-orange-500 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                                        Explorar Catálogo
                                    </button>
                                </div>
                                <div className="lg:w-1/2 p-4">
                                    <div className="relative">
                                        <div className="w-full h-64 lg:h-80 bg-white/10 rounded-2xl flex items-center justify-center">
                                            <div className="text-white/50 text-center">
                                                <div className="w-24 h-24 mx-auto mb-4 bg-white/20 rounded-lg flex items-center justify-center">
                                                    <div className="w-16 h-16 bg-red-500 rounded"></div>
                                                </div>
                                                <p>Hero Image Placeholder</p>
                                                <p className="text-sm">LEGO Minifigures</p>
                                            </div>
                                        </div>
                                        <div className="absolute top-4 right-4 bg-white rounded-lg px-3 py-2">
                                            <div className="flex items-center space-x-2">
                                                <div className="w-6 h-6 bg-orange-500 rounded-md"></div>
                                                <span className="font-bold text-gray-900">TOYS AND BRICKS</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Shop by Category */}
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                                Shop by Category
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Browse our extensive collection of toys and collectibles across various categories
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {/* Category Card 1 */}
                            <div className="group cursor-pointer">
                                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-100 to-red-200 p-6 h-48">
                                    <div className="relative z-10">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">LEGO Sets</h3>
                                        <p className="text-gray-700 text-sm mb-4">Construye mundos increíbles</p>
                                    </div>
                                    <div className="absolute bottom-4 right-4">
                                        <div className="w-16 h-16 bg-red-500/20 rounded-lg flex items-center justify-center">
                                            <div className="w-10 h-10 bg-red-500 rounded"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Category Card 2 */}
                            <div className="group cursor-pointer">
                                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200 p-6 h-48">
                                    <div className="relative z-10">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">Funkos</h3>
                                        <p className="text-gray-700 text-sm mb-4">Colecciona tus favoritos</p>
                                    </div>
                                    <div className="absolute bottom-4 right-4">
                                        <div className="w-16 h-16 bg-blue-500/20 rounded-lg flex items-center justify-center">
                                            <div className="w-10 h-10 bg-blue-500 rounded-full"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Category Card 3 */}
                            <div className="group cursor-pointer">
                                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-100 to-green-200 p-6 h-48">
                                    <div className="relative z-10">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">Anime</h3>
                                        <p className="text-gray-700 text-sm mb-4">Figuras de acción épicas</p>
                                    </div>
                                    <div className="absolute bottom-4 right-4">
                                        <div className="w-16 h-16 bg-green-500/20 rounded-lg flex items-center justify-center">
                                            <div className="w-10 h-10 bg-green-500 rounded"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Category Card 4 */}
                            <div className="group cursor-pointer">
                                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-100 to-purple-200 p-6 h-48">
                                    <div className="relative z-10">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">Star Wars</h3>
                                        <p className="text-gray-700 text-sm mb-4">Una galaxia muy lejana</p>
                                    </div>
                                    <div className="absolute bottom-4 right-4">
                                        <div className="w-16 h-16 bg-purple-500/20 rounded-lg flex items-center justify-center">
                                            <div className="w-10 h-10 bg-purple-500 rounded"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Category Card 5 */}
                            <div className="group cursor-pointer">
                                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-yellow-100 to-yellow-200 p-6 h-48">
                                    <div className="relative z-10">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">Harry Potter</h3>
                                        <p className="text-gray-700 text-sm mb-4">Magia y aventuras</p>
                                    </div>
                                    <div className="absolute bottom-4 right-4">
                                        <div className="w-16 h-16 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                                            <div className="w-10 h-10 bg-yellow-500 rounded"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Category Card 6 */}
                            <div className="group cursor-pointer">
                                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-pink-100 to-pink-200 p-6 h-48">
                                    <div className="relative z-10">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">Peluches</h3>
                                        <p className="text-gray-700 text-sm mb-4">Suaves y adorables</p>
                                    </div>
                                    <div className="absolute bottom-4 right-4">
                                        <div className="w-16 h-16 bg-pink-500/20 rounded-lg flex items-center justify-center">
                                            <div className="w-10 h-10 bg-pink-500 rounded-full"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-gray-900 text-white py-12">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col md:flex-row items-center justify-between">
                            <div className="flex items-center space-x-2 mb-4 md:mb-0">
                                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                                    <div className="w-6 h-6 bg-blue-600 rounded-sm flex items-center justify-center">
                                        <div className="w-3 h-3 bg-white rounded-sm"></div>
                                    </div>
                                </div>
                                <div>
                                    <span className="text-xl font-bold">TOYS</span>
                                    <span className="text-xl font-bold text-orange-500 ml-1">BRICKS</span>
                                </div>
                            </div>
                            <p className="text-gray-400 text-sm">
                                © 2024 TOYS AND BRICKS. Todos los derechos reservados.
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}