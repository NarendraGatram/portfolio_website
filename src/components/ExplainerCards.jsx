"use client";

import { motion } from "framer-motion";
import { Database, Server, Workflow, Layers, BrainCircuit, Cpu } from "lucide-react";

const steps = [
    {
        title: "Ingestion",
        icon: <Server className="w-8 h-8 text-datastream" />,
        description: "Collecting raw data from various sources (APIs, DBs, Logs)."
    },
    {
        title: "Transformation",
        icon: <Layers className="w-8 h-8 text-datastream" />,
        description: "Cleaning and structuring data for analysis (dbt, Spark)."
    },
    {
        title: "Storage",
        icon: <Database className="w-8 h-8 text-datastream" />,
        description: "Optimized warehousing for fast retrieval (Snowflake, BigQuery)."
    },
    {
        title: "Orchestration",
        icon: <Workflow className="w-8 h-8 text-datastream" />,
        description: "Managing complex workflows and dependencies (Airflow, Dagster)."
    }
];

export default function ExplainerCards() {
    return (
        <section className="py-20 px-6 bg-blueprint/10">
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-2 gap-12 mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-blueprint/20 p-8 rounded-xl border border-blueprint"
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <Cpu className="w-10 h-10 text-datastream" />
                            <h2 className="text-2xl font-bold text-white font-mono">Who is a Data Engineer?</h2>
                        </div>
                        <p className="text-gray-300 leading-relaxed">
                            The builders of the information highway. We don't just analyze data; we build the systems that move, store, and clean it. We ensure data is reliable, accessible, and ready for consumption.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-blueprint/20 p-8 rounded-xl border border-blueprint"
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <BrainCircuit className="w-10 h-10 text-datastream" />
                            <h2 className="text-2xl font-bold text-white font-mono">The Importance in the AI Era</h2>
                        </div>
                        <p className="text-gray-300 leading-relaxed">
                            Models like GPT-4 are useless without clean data. Data Engineering is the foundation that makes AI possible. Garbage in, garbage out—we prevent the garbage.
                        </p>
                    </motion.div>
                </div>

                <h3 className="text-3xl font-bold text-center text-white mb-10 font-mono">What We Do</h3>

                <div className="grid md:grid-cols-4 gap-6">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-background border border-blueprint p-6 rounded-lg hover:border-datastream transition-colors group"
                        >
                            <div className="mb-4 p-3 bg-blueprint/30 rounded-full w-fit group-hover:bg-datastream/20 transition-colors">
                                {step.icon}
                            </div>
                            <h4 className="text-xl font-bold text-white mb-2 font-mono">{step.title}</h4>
                            <p className="text-sm text-gray-400">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
