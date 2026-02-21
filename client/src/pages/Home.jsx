import React from 'react';
import Hero from '../components/home/Hero';
import Features from '../components/home/Features';

export default function Home() {
    return (
        <div className="flex flex-col items-center">
            <Hero />
            <Features />
        </div>
    );
}
