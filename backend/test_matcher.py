from job_matcher import match_skills

resume_skills = [
     "Python", "Java", "SQL", "Pandas", "FastAPI"
]

job_skills = [
     "Python", "Java", "SQL",
     "Machine Learning", "FastAPI", "Docker"
]

result = match_skills(resume_skills, job_skills)

print(result)
