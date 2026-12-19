def match_skills(resume_skills, job_skills):
    
    # Converts lists into sets
    resume_set = set(resume_skills)
    job_set = set(job_skills)

    # Find common skills
    matched_skills = resume_set.intersection(job_set)

    # Find missing skills
    missing_skills = job_set.difference(resume_set)

    # Calculate match percentage
    if len(job_set) == 0:
        match_percentage = 0
    else:
        match_percentage = (
             len(matched_skills) / len(job_set)
        ) * 100

    return{
         "matched_skills": sorted(matched_skills),
         "missing_skills": sorted(missing_skills),
         "match_percentage": round(match_percentage, 2)
    }
