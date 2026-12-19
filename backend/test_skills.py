from skill_extractor import extract_skills

resume_text = """
Jitesh Pancholi
B.Tech Computer Science

Skills:
Python, Java, SQL, Machine Learning,
Pandas, NumPy, FastAPI, React.

Projects:
Built a machine learning application
using Python and Scikit-learn.
"""

skills = extract_skills(resume_text)

print("Extracted Technical Skills:")

for skill in skills:
	print("-", skill)
