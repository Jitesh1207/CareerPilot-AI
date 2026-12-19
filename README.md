# CareerPilot-AI

**An AI-powered resume analysis and job-matching application.**

CareerPilot-AI helps users evaluate how well their resume matches a job description. Upload a PDF resume, enter a job description, and receive a match analysis with relevant skills and recommendations.

## Features

- **PDF Resume Upload:** Upload and validate PDF resumes.
- **Resume Text Extraction:** Extract text from uploaded PDF files.
- **Skill Extraction:** Identify relevant skills from resume content.
- **Job Matching:** Compare resume skills against a job description.
- **Match Percentage:** View an overall resume-to-job match score.
- **Matched Skills:** See skills found in both the resume and job description.
- **Missing Skills:** Identify skills that may need improvement.
- **Recommendations:** Get suggestions based on missing skills.

## Tech Stack

**Backend**

- Python
- FastAPI
- PyPDF

**Frontend**

- React
- Vite
- Tailwind CSS

**Deployment**

- Docker
- Docker Compose
- Nginx

## Project Structure

```text
CareerPilot-AI/
├── backend/
│   ├── main.py
│   ├── job_matcher.py
│   ├── recommendations.py
│   ├── skill_extractor.py
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   └── nginx.conf
├── compose.yaml
├── .gitignore
└── README.md
```

## Run with Docker

Make sure Docker and Docker Compose are installed.

Clone the repository:

```bash
git clone https://github.com/jitesh1207/CareerPilot-AI.git
cd CareerPilot-AI
```

Build and start the application:

```bash
docker compose up --build
```

Open the application:

- **Frontend:** [http://localhost:8080](http://localhost:8080)
- **Backend API:** [http://localhost:8000](http://localhost:8000)
- **API Documentation:** [http://localhost:8000/docs](http://localhost:8000/docs)

Stop the application:

```bash
docker compose down
```

## Run Locally (Development)

### Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend

Open a second terminal:

```bash
cd frontend
npm ci
npm run dev
```

## API Endpoint

| Method | Endpoint        | Purpose                                    |
| ------ | --------------- | ------------------------------------------ |
| POST   | `/match-resume` | Analyze a resume against a job description |

The endpoint accepts:

- `file`: PDF resume
- `job_description`: Job description text

## Future Improvements

- Support for more resume formats.
- Advanced NLP-based skill extraction.
- Resume improvement suggestions.
- User accounts and analysis history.
- More detailed job-fit insights.

---

**Built as a portfolio project to explore full-stack development, Python APIs, and containerized deployment.**
