import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Zap, Rocket } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative w-full py-20 lg:py-32 overflow-hidden bg-white">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
            <div className="container relative mx-auto px-4 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold uppercase tracking-wider mb-8 animate-fade-in">
                    <Zap size={14} />
                    Next-Gen Productivity
                </div>
                <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-gray-900 mb-6">
                    Manage tasks with <br />
                    <span className="text-gradient">unmatched precision</span>
                </h1>
                <p className="max-w-2xl mx-auto text-lg lg:text-xl text-gray-600 mb-10 leading-relaxed">
                    TaskApp brings together teams and tasks in one place. Streamlined, scalable, and secure. Built for high-performance individuals.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link to="/register">
                        <Button size="lg" variant="premium" className="h-14 px-10 text-lg">
                            Get Started <Rocket className="ml-2" size={20} />
                        </Button>
                    </Link>
                    <Link to="/login">
                        <Button size="lg" variant="outline" className="h-14 px-10 text-lg border-2">
                            Sign In
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
