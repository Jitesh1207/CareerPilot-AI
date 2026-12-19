from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from skill_extractor import extract_skills
from fastapi import FastAPI, UploadFile, File, HTTPException
from pypdf import PdfReader
from io import BytesIO
from fastapi import Form
from job_matcher import match_skills
from recommendations import generate_recommendations

app = FastAPI(
    title="CareerPilot-AI",
    description="AI Powered Career and Placement Assistant",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Welcome to CareerPilot AI!",
        "status": "Running successfully"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/upload-resume")
async def upload_resume(file: UploadFile = File(...)):

    # Step 1: Validate file extension
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    # Step 2: Read uploaded file
    contents = await file.read()

    # Step 3: Check file size
    if len(contents) > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="File size must be below 5 MB"
        )

    # Step 4: Validate PDF format
    if not contents.startswith(b"%PDF-"):
        raise HTTPException(
            status_code=400,
            detail="Invalid PDF file"
        )

    try:
        # Step 5: Extract text from PDF
        pdf = PdfReader(BytesIO(contents))

        extracted_text = ""

        for page in pdf.pages:
            extracted_text += page.extract_text() or ""

        if not extracted_text.strip():
            raise HTTPException(
                status_code=422,
                detail="No readable text found in PDF"
            )

        # Step 6: Extract technical skills
        skills = extract_skills(extracted_text)

        # Step 7: Return final result
        return {
            "filename": file.filename,
            "total_pages": len(pdf.pages),
            "total_skills_found": len(skills),
            "technical_skills": skills,
            "message": "Resume analyzed successfully!"
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Unable to read PDF file"
        )

    finally:
        await file.close()

class ResumeText(BaseModel):
	text: str

@app.post("/extract-skills")
def analyze_skills(resume: ResumeText):

	skills = extract_skills(resume.text)

	return{
		"total_skills_found":len(skills),
		"technical_skills":skills,
		"message":"Skills extracted successfully!"
	}

@app.post("/match-resume")
async def match_resume(
    file: UploadFile = File(...),
    job_description: str = Form(...)
):
    #Validate PDF
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
             status_code=400,
             detail="Only PDF files are allowed"
        )

    contents = await file.read()

    if len(contents) > 5 * 1024 * 1024:
        raise HTTPException(
             status_code = 413,
             detail = "File size must be below 5 MB"
        )

    if not contents.startswith(b"%PDF-"):
        raise HTTPException(
             status_code = 400,
             detail = "Invalid PDF file"
        )

    if not job_description.strip():
        raise HTTPException(
             status_code = 400,
             detail = "Job description cannot be empty"
        )

    try:
        # Extract resume text
        pdf = PdfReader(BytesIO(contents))
        resume_text = ""

        for page in pdf.pages:
            resume_text += page.extract_text() or ""

        if not resume_text.strip():
            raise HTTPException(
                 status_code = 422,
                 detail = "No readable text found in PDF"
            )

        resume_skills = extract_skills(resume_text)
        job_skills = extract_skills(job_description)

        result = match_skills(resume_skills, job_skills)

        recommendations = generate_recommendations(
            result["missing_skills"]
        )

        return {
            "filename": file.filename,
            "resume_skills": resume_skills,
            "job_required_skills": job_skills,
            "matched_skills": result["matched_skills"],
            "missing_skills": result["missing_skills"],
            "match_percentage": result["match_percentage"],
            "recommendations": recommendations,
            "message": "Resume matching and skill-gap analysis completed successfully!"
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code = 400,
            detail = "Unable to analyze resume"
        )

    finally:
        await file.close()
