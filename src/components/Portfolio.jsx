"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Terminal, Code2, Cpu, Activity } from "lucide-react";

const projects = [
    {
        title: "Sentiment Analysis on Movie Reviews",
        tech: ["Python", "Deep Learning (LSTM)", "Streamlit"],
        description: "Developed a sentiment classifier using the IMDB dataset (50k reviews) to identify positive/negative sentiment. Built an interactive Streamlit web app for real-time predictions.",
        link: "https://github.com/NarendraGatram/sentiment-analysis-movie_review-streamlit",
        icon: <Code2 className="w-6 h-6 text-cyan-400" />
    },
    {
        title: "Movie Recommendation System",
        tech: ["Python", "Jupyter Notebook", "Machine Learning"],
        description: "Built a content-based recommendation system suggesting movies based on similarity in features such as genres, actors, and descriptions.",
        link: "#",
        icon: <Cpu className="w-6 h-6 text-purple-400" />
    },
    {
        title: "Disease Prediction using Deep Learning",
        tech: ["Python", "TensorFlow", "Streamlit"],
        description: "Developed an ANN model to predict diseases based on user-input symptoms. Built an interactive Streamlit web app for real-time disease prediction and health awareness.",
        link: "https://github.com/NarendraGatram/Disease_prediction_ANN",
        icon: <Activity className="w-6 h-6 text-emerald-400" />
    }
];

const skills = [
    "Python", "Java", "SQL", "Spark", "Kafka", "AWS", "Snowflake", "dbt", "Airflow", "Docker", "Kubernetes", "Git"
];

export default function Portfolio() {
    return (
        <section id="portfolio" className="py-24 px-6 bg-gradient-to-b from-background to-blueprint/20 relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-20 w-96 h-96 bg-datastream/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
            </div>

            <div className="max-w-6xl mx-auto relative z-10">

                {/* Bio Section */}
                <div className="mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-blueprint/30 border border-blueprint/50 rounded-xl overflow-hidden max-w-3xl mx-auto shadow-[0_0_40px_rgba(30,41,59,0.3)] backdrop-blur-md"
                    >
                        <div className="bg-blueprint/40 px-4 py-3 border-b border-blueprint/50 flex items-center gap-2">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                            </div>
                            <span className="ml-4 text-xs text-gray-400 font-mono">bio.txt</span>
                        </div>
                        <div className="p-8 font-mono text-sm md:text-base text-gray-300 leading-relaxed">
                            <p className="mb-4">
                                <span className="text-datastream font-bold">root@narendra:~$</span> cat bio.txt
                            </p>
                            <p className="mb-4">
                                I am a passionate Computer Science student eager to begin a career in the tech industry.
                                My aim is to apply my programming knowledge and creativity to contribute effectively to projects.
                            </p>
                            <p>
                                I believe that <span className="text-white font-bold">clean data is the fuel for the AI revolution</span>.
                                Continuously learning and growing into a skilled and responsible professional.
                            </p>
                        </div>
                    </motion.div>
                </div>

                {/* Projects Section */}
                <div className="mb-24">
                    <h2 className="text-4xl font-bold text-white mb-12 font-mono flex items-center gap-4 justify-center">
                        <Terminal className="text-datastream w-10 h-10" />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                            Featured Projects
                        </span>
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative bg-blueprint/20 border border-blueprint/50 rounded-2xl p-6 hover:border-datastream/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(59,130,246,0.15)]"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-datastream/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="p-3 bg-blueprint/40 rounded-lg group-hover:bg-datastream/20 transition-colors">
                                            {project.icon}
                                        </div>
                                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                            <Github size={20} />
                                        </a>
                                    </div>

                                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-datastream transition-colors">
                                        {project.title}
                                    </h3>

                                    <p className="text-gray-400 text-sm mb-6 line-clamp-3">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {project.tech.map((t, i) => (
                                            <span key={i} className="text-xs font-medium bg-blueprint/40 text-datastream px-2.5 py-1 rounded-md border border-blueprint/50">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Skills Cloud */}
                <div>
                    <h2 className="text-3xl font-bold text-white mb-12 font-mono text-center">
                        <span className="border-b-4 border-datastream pb-2">Technical Arsenal</span>
                    </h2>
                    <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
                        {skills.map((skill, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="px-5 py-2.5 bg-blueprint/30 border border-blueprint/50 text-gray-300 rounded-lg font-mono hover:border-datastream hover:text-white hover:bg-datastream/20 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all cursor-default"
                            >
                                {skill}
                            </motion.span>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
