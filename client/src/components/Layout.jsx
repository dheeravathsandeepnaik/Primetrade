import React from 'react';
import Navbar from './Navbar';

export default function Layout({ children }) {
    return (
        <div className="min-h-screen bg-[#FAFAFB]">
            <Navbar />
            <main>{children}</main>
            <footer className="border-t border-gray-100 bg-white py-12">
                <div className="container mx-auto px-4 text-center text-gray-500">
                    <p>© {new Date().getFullYear()} TaskApp. Built for performance and scalability.</p>
                </div>
            </footer>
        </div>
    );
}
