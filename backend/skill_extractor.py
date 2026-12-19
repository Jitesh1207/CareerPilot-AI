import re

# Technical skills dictionary

SKILL_DATABASE = [
    "Python",
    "Java",
    "C++",
    "C",
    "SQL",
    "Machine Learning",
    "Deep Learning",
    "Artificial Intelligence",
    "Data Analysis",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "TensorFlow",
    "PyTorch",
    "FastAPI",
    "Flask",
    "Django",
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Spring Boot",
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "Docker",
    "Kubernetes",
    "Git",
    "Power BI",
    "Excel"
]


def extract_skills(text):

    # Step 1: Normalize text
    text = text.lower()

    # Step 2: Store extracted skills
    extracted_skills = []

    # Step 3: Match skills
    for skill in SKILL_DATABASE:

        pattern = r"(?<!\w)" + re.escape(skill.lower()) + r"(?!\w)"

        if re.search(pattern, text):
            extracted_skills.append(skill)

    # Step 4: Return extracted skills
    return extracted_skills
