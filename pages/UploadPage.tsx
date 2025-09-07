import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  X,
  Bot,
  ArrowRight
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import Button from '@/components/ui/Button'
import GlassCard from '@/components/ui/GlassCard'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

interface UploadedFile {
  file: File
  preview: string
  status: 'uploading' | 'success' | 'error'
  error?: string
}

export default function UploadPage() {
  const [resumeFile, setResumeFile] = useState<UploadedFile | null>(null)
  const [jobDescFile, setJobDescFile] = useState<UploadedFile | null>(null)
  const [processing, setProcessing] = useState(false)
  const [dragOver, setDragOver] = useState<'resume' | 'job' | null>(null)

  const { userProfile } = useAuth()
  const navigate = useNavigate()

  const validateFile = (file: File): string | null => {
    if (file.type !== 'application/pdf') {
      return 'Please upload a PDF file'
    }
    if (file.size > 10 * 1024 * 1024) {
      return 'File size must be less than 10MB'
    }
    return null
  }

  const handleFileUpload = useCallback((file: File, type: 'resume' | 'job') => {
    const error = validateFile(file)
    if (error) {
      const uploadedFile: UploadedFile = {
        file,
        preview: file.name,
        status: 'error',
        error
      }
      if (type === 'resume') setResumeFile(uploadedFile)
      else setJobDescFile(uploadedFile)
      return
    }

    const uploadedFile: UploadedFile = {
      file,
      preview: file.name,
      status: 'uploading'
    }

    if (type === 'resume') setResumeFile(uploadedFile)
    else setJobDescFile(uploadedFile)

    // Simulate upload process
    setTimeout(() => {
      const successFile: UploadedFile = {
        ...uploadedFile,
        status: 'success'
      }
      if (type === 'resume') setResumeFile(successFile)
      else setJobDescFile(successFile)
    }, 1500)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent, type: 'resume' | 'job') => {
    e.preventDefault()
    setDragOver(null)
    
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      handleFileUpload(files[0], type)
    }
  }, [handleFileUpload])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>, type: 'resume' | 'job') => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleFileUpload(files[0], type)
    }
  }, [handleFileUpload])

  const removeFile = (type: 'resume' | 'job') => {
    if (type === 'resume') setResumeFile(null)
    else setJobDescFile(null)
  }

  const handleProcessDocuments = async () => {
    if (!resumeFile || !jobDescFile || resumeFile.status !== 'success' || jobDescFile.status !== 'success') {
      return
    }

    setProcessing(true)
    
    try {
      // Create FormData for file upload
      const formData = new FormData()
      formData.append('resume', resumeFile.file)
      formData.append('jobDescription', jobDescFile.file)

      // Get auth token
      const { data: { session } } = await supabase.auth.getSession()
      if (!session?.access_token) {
        throw new Error('No authentication token')
      }

      // Upload documents to backend
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/interview/upload-documents`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${session.access_token}`
        },
        body: formData
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to process documents')
      }

      const result = await response.json()
      
      // Check if variables need completion
      if (result.missingVariables && result.missingVariables.length > 0) {
        navigate(`/complete-variables/${result.sessionId}`)
      } else {
        navigate(`/interview/${result.sessionId}`)
      }
      
    } catch (error) {
      console.error('Document processing error:', error)
      setProcessing(false)
      // Show error to user
      alert(`Failed to process documents: ${error.message}`)
    }
  }

  const canProceed = resumeFile?.status === 'success' && jobDescFile?.status === 'success'

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Animated Background */}
      <div className="fixed inset-0 gradient-mesh opacity-10" />
      <div className="fixed inset-0 bg-bg-primary/90" />

      {/* Navigation */}
      <nav className="relative z-10 px-6 py-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gradient">AI Interview</span>
          </div>
          <div className="text-white/60">
            Step 1 of 3: Upload Documents
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">
            Upload Your <span className="text-gradient">Documents</span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Upload your resume and the job description to get personalized interview questions
            tailored to your experience and the role requirements.
          </p>
        </motion.div>

        {processing ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto"
          >
            <GlassCard className="p-12 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6 animate-spin">
                <Bot className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Processing Your Documents</h2>
              <p className="text-white/80 mb-6">
                Our AI is analyzing your resume and job description to create personalized interview questions...
              </p>
              <div className="space-y-3">
                <div className="flex items-center justify-center space-x-2 text-success">
                  <CheckCircle className="w-5 h-5" />
                  <span>Documents uploaded successfully</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-primary">
                  <LoadingSpinner size="sm" />
                  <span>Extracting key information...</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-white/40">
                  <div className="w-5 h-5 rounded-full border-2 border-white/20" />
                  <span>Generating interview questions</span>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ) : (
          <div className="space-y-8">
            {/* Upload Areas */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Resume Upload */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div
                  className={`relative border-2 border-dashed rounded-2xl p-8 transition-all duration-300 ${
                    dragOver === 'resume' 
                      ? 'border-primary bg-primary/10' 
                      : resumeFile?.status === 'success'
                      ? 'border-success bg-success/10'
                      : resumeFile?.status === 'error'
                      ? 'border-error bg-error/10'
                      : 'border-white/20 hover:border-primary/50 bg-gradient-to-br from-blue-500/10 to-cyan-500/10'
                  }`}
                  onDragOver={(e) => {
                    e.preventDefault()
                    setDragOver('resume')
                  }}
                  onDragLeave={() => setDragOver(null)}
                  onDrop={(e) => handleDrop(e, 'resume')}
                >
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => handleFileSelect(e, 'resume')}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <FileText className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">📄 Upload Resume</h3>
                    <p className="text-white/60 mb-4">PDF format, up to 10MB</p>
                    
                    {resumeFile ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                          <div className="flex items-center space-x-2">
                            {resumeFile.status === 'uploading' && <LoadingSpinner size="sm" />}
                            {resumeFile.status === 'success' && <CheckCircle className="w-5 h-5 text-success" />}
                            {resumeFile.status === 'error' && <AlertCircle className="w-5 h-5 text-error" />}
                            <span className="text-sm truncate">{resumeFile.preview}</span>
                          </div>
                          <button
                            onClick={() => removeFile('resume')}
                            className="text-white/40 hover:text-white transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        {resumeFile.error && (
                          <p className="text-error text-sm">{resumeFile.error}</p>
                        )}
                      </div>
                    ) : (
                      <div className="text-white/40">
                        <Upload className="w-6 h-6 mx-auto mb-2" />
                        <p>Drag & drop or click to upload</p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Job Description Upload */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div
                  className={`relative border-2 border-dashed rounded-2xl p-8 transition-all duration-300 ${
                    dragOver === 'job' 
                      ? 'border-primary bg-primary/10' 
                      : jobDescFile?.status === 'success'
                      ? 'border-success bg-success/10'
                      : jobDescFile?.status === 'error'
                      ? 'border-error bg-error/10'
                      : 'border-white/20 hover:border-primary/50 bg-gradient-to-br from-purple-500/10 to-pink-500/10'
                  }`}
                  onDragOver={(e) => {
                    e.preventDefault()
                    setDragOver('job')
                  }}
                  onDragLeave={() => setDragOver(null)}
                  onDrop={(e) => handleDrop(e, 'job')}
                >
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => handleFileSelect(e, 'job')}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <FileText className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">📋 Upload Job Description</h3>
                    <p className="text-white/60 mb-4">PDF format, up to 10MB</p>
                    
                    {jobDescFile ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                          <div className="flex items-center space-x-2">
                            {jobDescFile.status === 'uploading' && <LoadingSpinner size="sm" />}
                            {jobDescFile.status === 'success' && <CheckCircle className="w-5 h-5 text-success" />}
                            {jobDescFile.status === 'error' && <AlertCircle className="w-5 h-5 text-error" />}
                            <span className="text-sm truncate">{jobDescFile.preview}</span>
                          </div>
                          <button
                            onClick={() => removeFile('job')}
                            className="text-white/40 hover:text-white transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        {jobDescFile.error && (
                          <p className="text-error text-sm">{jobDescFile.error}</p>
                        )}
                      </div>
                    ) : (
                      <div className="text-white/40">
                        <Upload className="w-6 h-6 mx-auto mb-2" />
                        <p>Drag & drop or click to upload</p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Process Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <Button
                size="lg"
                onClick={handleProcessDocuments}
                disabled={!canProceed}
                className="group"
              >
                Process Documents & Start Interview
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              {!canProceed && (
                <p className="text-white/60 text-sm mt-3">
                  Please upload both documents to continue
                </p>
              )}
            </motion.div>

            {/* Help Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="max-w-4xl mx-auto"
            >
              <GlassCard className="p-6">
                <h3 className="text-lg font-semibold mb-4">💡 Tips for Best Results</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-white/80">
                  <div>
                    <h4 className="font-medium text-white mb-2">Resume Guidelines:</h4>
                    <ul className="space-y-1">
                      <li>• Use a clear, professional format</li>
                      <li>• Include relevant work experience</li>
                      <li>• List technical skills and certifications</li>
                      <li>• Keep it concise (1-2 pages)</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-white mb-2">Job Description Tips:</h4>
                    <ul className="space-y-1">
                      <li>• Include complete job posting</li>
                      <li>• Ensure requirements are clearly listed</li>
                      <li>• Include company information if available</li>
                      <li>• Check for role responsibilities</li>
                    </ul>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}
