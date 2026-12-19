from recommendations import generate_recommendations

missing_skills = [
    "Docker",
    "Kubernetes",
    "AWS",
    "Python"
]

results = generate_recommendations(missing_skills)

for item in results:
    print("\nSkill:", item["skill"])
    print("Learn:", item["recommendation"])
    print("Practice:", item["practice"])
    print("Project:", item["project"])
