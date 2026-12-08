'use client'

import { useState } from 'react'
import { FiDownload, FiUpload, FiFile, FiCheck } from 'react-icons/fi'

export default function ResumeManager() {
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [resumeUrl, setResumeUrl] = useState('/resume.pdf')
  const [downloadCount, setDownloadCount] = useState(0)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type === 'application/pdf') {
      setResumeFile(file)
      // In production, upload to server/cloud storage
      const url = URL.createObjectURL(file)
      setResumeUrl(url)
      alert('Resume uploaded successfully!')
    } else {
      alert('Please upload a PDF file')
    }
  }

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = resumeUrl
    link.download = 'Rohit_Soni_Resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    setDownloadCount(downloadCount + 1)
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Resume Management</h2>

      <div className="space-y-6">
        {/* Upload Section */}
        <div className="p-6 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg">
          <div className="text-center">
            <FiUpload className="mx-auto text-4xl text-slate-400 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Upload Resume</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
              Upload your latest resume in PDF format
            </p>
            <label className="btn-primary inline-flex items-center gap-2 cursor-pointer">
              <FiFile />
              Choose File
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
            {resumeFile && (
              <div className="mt-4 flex items-center justify-center gap-2 text-green-600">
                <FiCheck />
                <span className="text-sm">{resumeFile.name}</span>
              </div>
            )}
          </div>
        </div>

        {/* Current Resume */}
        <div className="p-6 bg-slate-100 dark:bg-slate-700 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Current Resume</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FiFile className="text-2xl text-primary-600" />
              <div>
                <p className="font-medium">Rohit_Soni_Resume.pdf</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Last updated: {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>
            <button
              onClick={handleDownload}
              className="btn-secondary flex items-center gap-2"
            >
              <FiDownload />
              Download
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Total Downloads
            </p>
            <p className="text-3xl font-bold text-primary-600">{downloadCount}</p>
          </div>
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">File Size</p>
            <p className="text-3xl font-bold text-green-600">2.4 MB</p>
          </div>
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Format</p>
            <p className="text-3xl font-bold text-blue-600">PDF</p>
          </div>
        </div>

        {/* Download Link for Portfolio */}
        <div className="p-6 border border-slate-200 dark:border-slate-700 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Public Download Link</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Share this link on your portfolio for visitors to download your resume
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              value={`${window.location.origin}/resume.pdf`}
              readOnly
              className="flex-1 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-sm"
            />
            <button
              onClick={() => {
                navigator.clipboard.writeText(`${window.location.origin}/resume.pdf`)
                alert('Link copied to clipboard!')
              }}
              className="btn-secondary"
            >
              Copy
            </button>
          </div>
        </div>

        {/* Instructions */}
        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
          <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
            📝 Instructions
          </h4>
          <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
            <li>• Upload your resume in PDF format (max 5MB)</li>
            <li>• The file will be available at /resume.pdf</li>
            <li>• Add a download button in your Contact section</li>
            <li>• Keep your resume updated regularly</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
