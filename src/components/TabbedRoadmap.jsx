"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { roadmapContent } from "@/data/roadmapContent";
import { Code, Database, Map } from "lucide-react";
import clsx from "clsx";

const tabs = [
    { id: "python", label: "Python", icon: <Code size={18} /> },
    { id: "sql", label: "SQL Mastery", icon: <Database size={18} /> },
    { id: "roadmap", label: "The DE Roadmap", icon: <Map size={18} /> },
];

export default function TabbedRoadmap() {
    const [activeTab, setActiveTab] = useState("python");
    const content = roadmapContent[activeTab];

    return (
        <section id="roadmap" className="py-20 px-6 bg-background">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12 font-mono">
                    Roadmap to <span className="text-datastream">Mastery</span>
                </h2>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={clsx(
                                "flex items-center gap-2 px-6 py-3 rounded-full font-mono transition-all border cursor-pointer",
                                activeTab === tab.id
                                    ? "bg-datastream border-datastream text-white shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                                    : "bg-blueprint/20 border-blueprint text-gray-400 hover:border-datastream hover:text-white"
                            )}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="relative min-h-[600px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="bg-blueprint/10 border border-blueprint rounded-2xl p-8 md:p-12 backdrop-blur-sm"
                        >
                            <div className="mb-8">
                                <h3 className="text-2xl font-bold text-white mb-2 font-mono">{content.title}</h3>
                                <p className="text-gray-400 mb-6">{content.description}</p>

                                {/* PDF Viewer */}
                                <div className="w-full h-[500px] bg-white/5 rounded-lg border border-blueprint/30 overflow-hidden mb-8 relative group">
                                    <iframe
                                        src={`${content.pdf}#toolbar=0`}
                                        className="w-full h-full"
                                        title={content.title}
                                    />
                                    {/* Logo Mask - Hides the roadmap.sh branding */}
                                    <div className="absolute top-2 right-2 w-32 h-12 bg-white z-10 pointer-events-none" />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-8">
                                {content.items.map((item, idx) => (
                                    <div key={idx} className="bg-background/50 p-6 rounded-xl border border-blueprint/50">
                                        <h4 className="text-lg font-bold text-datastream mb-4 font-mono border-b border-blueprint/50 pb-2">
                                            {item.category}
                                        </h4>
                                        <ul className="space-y-3">
                                            {item.topics.map((topic, tIdx) => (
                                                <li key={tIdx} className="flex items-center gap-3 text-gray-300">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-datastream" />
                                                    {topic}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
