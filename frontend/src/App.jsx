
import { useState } from 'react'

function App() {
  const [file, setFile] = useState(null)
  const [jobDescription, setJobDescription] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setResult(null)

    if (!file) {
      setError('Please upload your resume PDF.')
      return
    }

    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setError('Only PDF files are allowed.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be below 5 MB.')
      return
    }

    if (!jobDescription.trim()) {
      setError('Please enter a job description.')
      return
    }

    const formData = new FormData()
    formData.append('file', file)
    formData.append('job_description', jobDescription)

    try {
      setLoading(true)

      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/match-resume`,
        {
          method: 'POST',
          body: formData,
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Something went wrong.')
      }

      setResult(data)

    } catch (err) {
      setError(err.message || 'Unable to connect to backend.')
    } finally {
      setLoading(false)
    }
  }

  const resumeSkills = result?.resume_skills || []
  const matchedSkills = result?.matched_skills || []
  const missingSkills = result?.missing_skills || []
  const recommendations = result?.recommendations || []

  const score = Math.min(
    100,
    Math.max(0, Number(result?.match_percentage) || 0)
  )

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* NAVBAR */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-indigo-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
              C
            </div>

            <div>
              <h1 className="text-xl font-extrabold text-slate-900">
                CareerPilot<span className="text-indigo-600"> AI</span>
              </h1>
              <p className="text-xs text-slate-400">
                Your Career Companion
              </p>
            </div>
          </div>

          <span className="hidden sm:block text-sm font-medium text-slate-500">
            AI-Powered Career Assistant
          </span>

        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-5 py-12">

        {/* HERO */}
        <section className="text-center mb-12">

          <span className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold mb-5">
            ✦ Smart Resume Analysis
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Your Next Career Move
            <span className="block text-indigo-600 mt-2">
              Starts Here.
            </span>
          </h2>

          <p className="text-slate-500 max-w-2xl mx-auto mt-5 leading-relaxed">
            Discover how well your resume matches your dream job.
            Identify skill gaps and get personalized recommendations
            to improve your career opportunities.
          </p>

        </section>

        {/* MAIN FORM */}
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">

          {/* RESUME UPLOAD */}
          <section className="bg-white p-7 md:p-8 rounded-2xl border border-slate-200 shadow-sm">

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-xl">
                📄
              </div>

              <div>
                <h3 className="font-bold text-lg">Upload Resume</h3>
                <p className="text-sm text-slate-400">
                  Upload your latest resume
                </p>
              </div>
            </div>

            <label className="block cursor-pointer border-2 border-dashed border-indigo-200 bg-indigo-50/40 hover:bg-indigo-50 hover:border-indigo-400 transition rounded-2xl p-10 text-center">

              <div className="text-5xl mb-4">☁️</div>

              <p className="font-bold text-slate-700">
                {file ? 'Choose another resume' : 'Click to upload your resume'}
              </p>

              <p className="text-sm text-slate-400 mt-2">
                PDF format only · Maximum 5 MB
              </p>

              <input
                type="file"
                accept=".pdf,application/pdf"
                className="hidden"
                onChange={(e) => {
                  setFile(e.target.files[0] || null)
                  setError('')
                  setResult(null)
                }}
              />

            </label>

            {file && (
              <div className="mt-5 bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">

                <span className="text-2xl">📑</span>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-green-700">
                    Resume selected
                  </p>
                  <p className="text-xs text-green-600 break-all mt-1">
                    {file.name}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setFile(null)}
                  className="text-green-700 font-bold hover:text-red-600"
                >
                  ✕
                </button>

              </div>
            )}

          </section>

          {/* JOB DESCRIPTION */}
          <section className="bg-white p-7 md:p-8 rounded-2xl border border-slate-200 shadow-sm">

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-xl">
                💼
              </div>

              <div>
                <h3 className="font-bold text-lg">Job Description</h3>
                <p className="text-sm text-slate-400">
                  Enter your target job requirements
                </p>
              </div>
            </div>

            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the complete job description here...

Example:
We are looking for a Python Developer with knowledge of Python, FastAPI, SQL, Machine Learning and REST APIs..."
              className="w-full h-56 p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none resize-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition text-sm leading-relaxed"
            />

            <div className="flex justify-between mt-3 text-xs text-slate-400">
              <span>Include skills and job requirements</span>
              <span>{jobDescription.length} characters</span>
            </div>

          </section>

          {/* SUBMIT BUTTON */}
          <div className="md:col-span-2 text-center mt-3">

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white px-10 py-4 rounded-xl font-bold shadow-lg shadow-indigo-200 transition transform hover:-translate-y-0.5"
            >

              {loading && (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              )}

              {loading ? 'Analyzing Resume...' : 'Analyze My Resume →'}

            </button>

            <p className="text-xs text-slate-400 mt-4">
              🔒 Your resume is used for analysis only.
            </p>

          </div>

        </form>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="mt-8 bg-red-50 border border-red-200 text-red-700 p-5 rounded-xl">
            <p className="font-bold">⚠ Analysis Error</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        )}

        {/* LOADING MESSAGE */}
        {loading && (
          <div className="mt-8 bg-indigo-50 border border-indigo-100 rounded-2xl p-8 text-center">

            <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4"></div>

            <h3 className="font-bold text-indigo-800">
              Analyzing Your Resume
            </h3>

            <p className="text-sm text-indigo-600 mt-2">
              Extracting skills and comparing job requirements...
            </p>

          </div>
        )}

        {/* RESULTS */}
        {result && (
          <section className="mt-16 space-y-8">

            <div className="text-center">
              <span className="text-sm font-bold text-indigo-600 uppercase tracking-wider">
                Analysis Complete
              </span>

              <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
                Your Resume Report
              </h2>

              <p className="text-slate-500 mt-2 break-all">
                File: {result.filename}
              </p>
            </div>

            {/* MATCH SCORE */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-10">

              <div className="text-center">

                <p className="text-slate-500 font-semibold">
                  Overall Resume Match
                </p>

                <h3 className="text-6xl font-extrabold text-indigo-600 mt-4">
                  {score}%
                </h3>

                <p className="text-sm text-slate-400 mt-2">
                  Match with your target job description
                </p>

              </div>

              <div className="max-w-2xl mx-auto bg-slate-100 h-4 rounded-full mt-8 overflow-hidden">

                <div
                  className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full transition-all duration-1000"
                  style={{ width: `${score}%` }}
                ></div>

              </div>

            </div>

            {/* SUMMARY CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-sm text-slate-500 font-medium">
                  Resume Skills
                </p>
                <h3 className="text-4xl font-extrabold text-indigo-600 mt-3">
                  {resumeSkills.length}
                </h3>
                <p className="text-xs text-slate-400 mt-2">
                  Skills identified
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-green-100 shadow-sm">
                <p className="text-sm text-slate-500 font-medium">
                  Matched Skills
                </p>
                <h3 className="text-4xl font-extrabold text-green-600 mt-3">
                  {matchedSkills.length}
                </h3>
                <p className="text-xs text-slate-400 mt-2">
                  Skills you already have
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-red-100 shadow-sm">
                <p className="text-sm text-slate-500 font-medium">
                  Missing Skills
                </p>
                <h3 className="text-4xl font-extrabold text-red-500 mt-3">
                  {missingSkills.length}
                </h3>
                <p className="text-xs text-slate-400 mt-2">
                  Skills to improve
                </p>
              </div>

            </div>

            {/* RESUME SKILLS */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">

              <h3 className="text-xl font-bold mb-5">
                📋 Skills Found in Your Resume
              </h3>

              <div className="flex flex-wrap gap-3">
                {resumeSkills.length > 0 ? (
                  resumeSkills.map((skill, index) => (
                    <span key={index} className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold">
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-slate-500">No skills found.</p>
                )}
              </div>

            </div>

            {/* MATCHED SKILLS */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">

              <h3 className="text-xl font-bold mb-5">
                <span className="text-green-600">✓</span> Matched Skills
              </h3>

              <div className="flex flex-wrap gap-3">
                {matchedSkills.length > 0 ? (
                  matchedSkills.map((skill, index) => (
                    <span key={index} className="bg-green-50 text-green-700 border border-green-200 px-4 py-2 rounded-full text-sm font-semibold">
                      ✓ {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-slate-500">No matching skills found.</p>
                )}
              </div>

            </div>

            {/* MISSING SKILLS */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">

              <h3 className="text-xl font-bold mb-5">
                <span className="text-red-500">!</span> Skills to Improve
              </h3>

              <div className="flex flex-wrap gap-3">
                {missingSkills.length > 0 ? (
                  missingSkills.map((skill, index) => (
                    <span key={index} className="bg-red-50 text-red-600 border border-red-200 px-4 py-2 rounded-full text-sm font-semibold">
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-green-600 font-medium">
                    Great! No missing skills found.
                  </p>
                )}
              </div>

            </div>

            {/* RECOMMENDATIONS */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">

              <h3 className="text-xl font-bold mb-6">
                ✨ Personalized Recommendations
              </h3>

              {recommendations.length > 0 ? (
                <div className="space-y-4">
                  {recommendations.map((item, index) => (
                    <div key={index} className="bg-indigo-50 border border-indigo-100 p-5 rounded-xl">
                      <h4 className="font-bold text-indigo-700">
                        {item.skill || `Recommendation ${index + 1}`}
                      </h4>

                      <p className="text-sm text-slate-600 mt-2">
                        {item.recommendation || item.description || item.message || 'Focus on learning and practicing this skill through projects.'}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-green-600">
                  No additional recommendations. Keep learning!
                </p>
              )}

            </div>

            {/* SUCCESS */}
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-green-700">
              <p className="font-bold">
                ✓ {result.message || 'Resume analysis completed successfully!'}
              </p>
            </div>

          </section>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 mt-20">
        <div className="max-w-6xl mx-auto px-6 py-8 text-center">

          <h3 className="font-extrabold text-lg text-slate-800">
            CareerPilot<span className="text-indigo-600"> AI</span>
          </h3>

          <p className="text-sm text-slate-400 mt-2">
            Build Your Career With Intelligence.
          </p>

          <p className="text-xs text-slate-400 mt-5">
            © 2026 CareerPilot AI. All rights reserved.
          </p>

        </div>
      </footer>

    </div>
  )
}

export default App
