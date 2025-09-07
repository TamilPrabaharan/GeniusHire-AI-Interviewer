import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { 
  User, 
  Briefcase, 
  Clock, 
  Target, 
  CheckCircle,
  ArrowRight,
  Bot
} from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import GlassCard from '@/components/ui/GlassCard'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

interface VariableFormData {
  candidate_name?: string
  years_experience?: number
  primary_skills?: string
  resume_summary?: string
  target_role?: string
  jd_requirements?: string
  company_culture?: string
  role_responsibilities?: string
}

export default function VariableCompletionPage() {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [sessionData, setSessionData] = useState<any>(null)
  const [missingVariables, setMissingVariables] = useState<string[]>([])

  const { register, handleSubmit, formState: { errors, isValid } } = useForm<VariableFormData>()

  useEffect(() => {
    // In a real implementation, fetch session data from API
    // For now, simulate missing variables
    const mockMissingVariables = ['candidate_name', 'years_experience', 'company_culture']
    setMissingVariables(mockMissingVariables)
  }, [sessionId])

  const getFieldLabel = (variable: string): string => {
    const labels: Record<string, string> = {
      candidate_name: 'Full Name',
      years_experience: 'Years of Experience',
      primary_skills: 'Primary Skills',
      resume_summary: 'Professional Summary',
      target_role: 'Target Role',
      jd_requirements: 'Job Requirements',
      company_culture: 'Company Culture',
      role_responsibilities: 'Role Responsibilities'
    }
    return labels[variable] || variable
  }

  const getFieldPlaceholder = (variable: string): string => {
    const placeholders: Record<string, string> = {
      candidate_name: 'Enter your full name',
      years_experience: 'Enter years of experience (e.g., 5)',
      primary_skills: 'Enter key skills (comma-separated)',
      resume_summary: 'Brief professional summary',
      target_role: 'Job title you are applying for',
      jd_requirements: 'Key technical requirements',
      company_culture: 'Company values and culture',
      role_responsibilities: 'Main job responsibilities'
    }
    return placeholders[variable] || `Enter ${variable}`
  }

  const getFieldIcon = (variable: string) => {
    const icons: Record<string, any> = {
      candidate_name: User,
      years_experience: Clock,
      primary_skills: Target,
      target_role: Briefcase,
      jd_requirements: CheckCircle,
      company_culture: User,
      role_responsibilities: Briefcase
    }
    const IconComponent = icons[variable] || User
    return <IconComponent className="w-5 h-5" />
  }

  const getFieldType = (variable: string): string => {
    if (variable === 'years_experience') return 'number'
    if (variable.includes('summary') || variable.includes('requirements') || variable.includes('responsibilities')) {
      return 'textarea'
    }
    return 'text'
  }

  const onSubmit = async (data: VariableFormData) => {
    setLoading(true)
    
    try {
      // In a real implementation, send data to API
      // await api.completeVariables(sessionId, data)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      navigate(`/interview/${sessionId}`)
    } catch (error) {
      console.error('Failed to complete variables:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!missingVariables.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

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
            Step 2 of 3: Complete Information
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">
            Complete Your <span className="text-gradient">Information</span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            We need a few more details to personalize your interview experience. 
            Please fill in the missing information below.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard className="p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {missingVariables.map((variable, index) => (
                  <motion.div
                    key={variable}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                  >
                    {getFieldType(variable) === 'textarea' ? (
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-white/80">
                          {getFieldLabel(variable)}
                        </label>
                        <div className="relative">
                          <div className="absolute left-3 top-3 text-white/40">
                            {getFieldIcon(variable)}
                          </div>
                          <textarea
                            {...register(variable as keyof VariableFormData, { required: true })}
                            placeholder={getFieldPlaceholder(variable)}
                            rows={4}
                            className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300 resize-none"
                          />
                        </div>
                        {errors[variable as keyof VariableFormData] && (
                          <p className="text-sm text-error">This field is required</p>
                        )}
                      </div>
                    ) : (
                      <Input
                        type={getFieldType(variable)}
                        label={getFieldLabel(variable)}
                        placeholder={getFieldPlaceholder(variable)}
                        icon={getFieldIcon(variable)}
                        {...register(variable as keyof VariableFormData, { 
                          required: true,
                          ...(variable === 'years_experience' && { min: 0, max: 50 })
                        })}
                        error={errors[variable as keyof VariableFormData] ? 'This field is required' : undefined}
                      />
                    )}
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="pt-6 border-t border-white/10"
              >
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => navigate('/upload')}
                  >
                    Back to Upload
                  </Button>
                  <Button
                    type="submit"
                    disabled={!isValid || loading}
                    className="group"
                  >
                    {loading ? (
                      <LoadingSpinner size="sm" />
                    ) : (
                      <>
                        Complete & Start Interview
                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </Button>
                </div>
              </motion.div>
            </form>
          </GlassCard>
        </motion.div>

        {/* Help Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8"
        >
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold mb-4">💡 Why do we need this information?</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-white/80">
              <div>
                <h4 className="font-medium text-white mb-2">Personalized Questions:</h4>
                <p>We use your experience level and skills to ask relevant, challenging questions that match your background.</p>
              </div>
              <div>
                <h4 className="font-medium text-white mb-2">Better Feedback:</h4>
                <p>Complete information helps our AI provide more accurate and actionable feedback on your performance.</p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  )
}
