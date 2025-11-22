export const roadmapContent = {
    sql: {
        title: "SQL Mastery",
        description: "The language of data. Essential for querying, manipulating, and defining data structures.",
        pdf: "/pdfs/sql.pdf",
        items: [
            {
                category: "Fundamentals",
                topics: [
                    "SELECT, FROM, WHERE",
                    "Joins (Inner, Left, Right, Full)",
                    "Aggregations (GROUP BY, HAVING)",
                    "Subqueries & CTEs"
                ]
            },
            {
                category: "Advanced",
                topics: [
                    "Window Functions (RANK, LEAD, LAG)",
                    "Stored Procedures & Functions",
                    "Indexing & Performance Tuning",
                    "Partitioning"
                ]
            }
        ]
    },
    python: {
        title: "Python",
        description: "The glue of the data ecosystem. Used for scripting, automation, and data transformation.",
        pdf: "/pdfs/python.pdf",
        items: [
            {
                category: "Core Python",
                topics: [
                    "Data Types & Structures (Lists, Dicts)",
                    "Control Flow & Loops",
                    "Functions & Modules",
                    "File I/O"
                ]
            },
            {
                category: "Data Libraries",
                topics: [
                    "Pandas (DataFrames, Series)",
                    "NumPy (Arrays, Math)",
                    "Requests (API Interaction)",
                    "PySpark (Big Data)"
                ]
            }
        ]
    },
    roadmap: {
        title: "The DE Roadmap",
        description: "The path to becoming a Data Engineer. From raw data to actionable insights.",
        pdf: "/pdfs/data-engineer.pdf",
        items: [
            {
                category: "Phase 1: Foundations",
                topics: [
                    "Linux & Terminal",
                    "SQL & Python",
                    "Git & Version Control"
                ]
            },
            {
                category: "Phase 2: Core Engineering",
                topics: [
                    "Data Modeling (Star/Snowflake)",
                    "ETL/ELT Pipelines",
                    "Cloud Platforms (AWS/GCP/Azure)"
                ]
            },
            {
                category: "Phase 3: Big Data & Streaming",
                topics: [
                    "Distributed Computing (Spark)",
                    "Streaming (Kafka)",
                    "Orchestration (Airflow)"
                ]
            }
        ]
    }
};
