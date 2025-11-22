"use client";

import { motion } from "framer-motion";
import { Terminal, ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background p-6">
            {/* Background Animation */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-datastream to-transparent animate-pulse" />
                <div className="absolute top-0 left-2/4 w-px h-full bg-gradient-to-b from-transparent via-datastream to-transparent animate-pulse delay-700" />
                <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-datastream to-transparent animate-pulse delay-1000" />
            </div>

            <div className="max-w-4xl w-full z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="border border-blueprint bg-blueprint/30 backdrop-blur-sm rounded-lg p-8 shadow-2xl"
                >
                    <div className="flex items-center gap-2 mb-6 border-b border-blueprint pb-4">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                        <span className="ml-4 text-sm text-gray-400 font-mono flex items-center gap-2">
                            <Terminal size={14} /> gatram_narendra@portfolio:~/
                        </span>
                    </div>

                    <div className="space-y-6">
                        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
                            Architecting the <br />
                            <span className="text-datastream">Intelligence of Tomorrow</span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed font-mono">
                            I am Gatram Narendra, an Aspiring Data Engineer bridging the gap between raw data and AI insights.
                        </p>

                        <div className="pt-4 flex flex-wrap gap-4">
                            <button
                                onClick={() => document.getElementById('roadmap')?.scrollIntoView({ behavior: 'smooth' })}
                                className="px-6 py-3 bg-datastream hover:bg-blue-600 text-white font-semibold rounded-md transition-all flex items-center gap-2 group cursor-pointer"
                            >
                                View Roadmap <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button
                                onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                                className="px-6 py-3 border border-datastream text-datastream hover:bg-datastream/10 font-semibold rounded-md transition-all cursor-pointer"
                            >
                                My Projects
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
