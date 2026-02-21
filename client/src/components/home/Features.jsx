import React from 'react';
import { CheckCircle, Zap, Shield } from 'lucide-react';

const features = [
    { title: "Real-time Sync", desc: "Your tasks stay updated across all devices, instantly.", icon: Zap },
    { title: "Enterprise Security", desc: "JWT-based authentication and secure data encryption.", icon: Shield },
    { title: "Scalable Architecture", desc: "Built with a robust React and Node.js foundation.", icon: CheckCircle },
];

export default function Features() {
    return (
        <section className="w-full py-24 bg-[#FAFAFB]">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Everything you need to ship faster</h2>
                    <p className="text-gray-500 max-w-xl mx-auto">Focus on what matters most. Our platform handles the complexity so you can stay in flow.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, i) => (
                        <div key={i} className="group p-8 rounded-2xl bg-white border border-gray-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/5 transition-all">
                            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                <feature.icon size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
