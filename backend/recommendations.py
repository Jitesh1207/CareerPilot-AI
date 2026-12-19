
SKILL_RECOMMENDATIONS = {
    "Python": {
        "recommendation": "Learn Python fundamentals, OOP, functions, and advanced programming concepts.",
        "practice": "Solve Python coding problems and practice file handling.",
        "project": "Build a Python-based Expense Tracker."
    },

    "Java": {
        "recommendation": "Learn OOP, Collections Framework, Exception Handling, and Java 8 features.",
        "practice": "Solve DSA problems using Java.",
        "project": "Build a Student Management System."
    },

    "SQL": {
        "recommendation": "Learn SQL queries, joins, subqueries, grouping, and window functions.",
        "practice": "Practice queries using real-world datasets.",
        "project": "Build a Sales Analysis Database."
    },

    "Machine Learning": {
        "recommendation": "Learn supervised learning, unsupervised learning, and model evaluation.",
        "practice": "Train models using Scikit-learn.",
        "project": "Build a House Price Prediction System."
    },

    "Pandas": {
        "recommendation": "Learn DataFrames, filtering, grouping, merging, and data cleaning.",
        "practice": "Analyze datasets using Pandas.",
        "project": "Build an Exploratory Data Analysis Dashboard."
    },

    "NumPy": {
        "recommendation": "Learn arrays, indexing, broadcasting, and mathematical operations.",
        "practice": "Practice numerical operations using NumPy.",
        "project": "Build a Statistical Data Analysis Tool."
    },

    "FastAPI": {
        "recommendation": "Learn API development, routing, validation, and HTTP methods.",
        "practice": "Create REST APIs using FastAPI.",
        "project": "Build a Job Application Management API."
    },

    "React": {
        "recommendation": "Learn components, props, state, hooks, and API integration.",
        "practice": "Build interactive React interfaces.",
        "project": "Build a Personal Portfolio Dashboard."
    },

    "Docker": {
        "recommendation": "Learn Docker images, containers, volumes, and Docker Compose.",
        "practice": "Containerize your existing applications.",
        "project": "Dockerize a Machine Learning Application."
    },

    "Kubernetes": {
        "recommendation": "Learn Pods, Deployments, Services, and ConfigMaps.",
        "practice": "Deploy containerized applications locally.",
        "project": "Deploy a Full-Stack Application using Kubernetes."
    },

    "AWS": {
        "recommendation": "Learn EC2, S3, IAM, and cloud deployment fundamentals.",
        "practice": "Deploy a small application on AWS.",
        "project": "Host a Resume Analysis Application on AWS."
    },

    "Git": {
        "recommendation": "Learn Git commands, branching, merging, and collaboration.",
        "practice": "Maintain your projects using Git and GitHub.",
        "project": "Create and maintain a collaborative GitHub project."
    },

    "PostgreSQL": {
        "recommendation": "Learn relational database design, joins, indexing, and queries.",
        "practice": "Create and query relational databases.",
        "project": "Build an Employee Management Database."
    }
}


def generate_recommendations(missing_skills):

    recommendations = []

    for skill in missing_skills:

        details = SKILL_RECOMMENDATIONS.get(
            skill,
            {
                "recommendation": f"Study the fundamentals of {skill}.",
                "practice": f"Practice {skill} through hands-on exercises.",
                "project": f"Build a practical project using {skill}."
            }
        )

        recommendations.append({
            "skill": skill,
            "recommendation": details["recommendation"],
            "practice": details["practice"],
            "project": details["project"]
        })

    return recommendations
