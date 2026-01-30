import { Navbar } from './Navbar';
import { Outlet } from 'react-router-dom';

export const Layout = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Outlet />
            </main>
            <footer className="bg-white border-t py-6 text-center text-gray-500 text-sm">
                © {new Date().getFullYear()} RideEasyCbe. All rights reserved.
            </footer>
        </div>
    );
};
