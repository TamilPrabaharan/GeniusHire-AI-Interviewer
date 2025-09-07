import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Mic, 
  MicOff, 
  Phone, 
  PhoneOff, 
  Clock, 
  Bot,
  Volume2,
  VolumeX
} from 'lucide-react'
import { supabase } from '@/lib/supabase'
import Button from '@/components/ui/Button'
import GlassCard from '@/components/ui/GlassCard'

export default function InterviewRoom() {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(1)
  const [interviewStatus, setInterviewStatus] = useState<'connecting' | 'active' | 'ended'>('connecting')
  const [conversationId, setConversationId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    startInterview()
  }, [sessionId])

  const startInterview = async () => {
    try {
      // Get auth token
      const { data: { session } } = await supabase.auth.getSession()
      if (!session?.access_token) {
        throw new Error('No authentication token')
      }

      // Start interview session
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/interview/start/${sessionId}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
          'Content-Type': 'application/json'
        }
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to start interview')
      }

      const result = await response.json()
      setConversationId(result.conversationId)
      setIsConnected(true)
      setInterviewStatus('active')

      // Initialize ElevenLabs WebSocket connection
      initializeElevenLabsConnection(result.conversationId)

    } catch (error) {
      console.error('Start interview error:', error)
      setError(error.message)
      setInterviewStatus('ended')
    }
  }

  const initializeElevenLabsConnection = async (convId: string) => {
    try {
      // This would connect to ElevenLabs WebSocket
      // For now, we'll simulate the connection
      console.log('Connecting to ElevenLabs conversation:', convId)
      
      // TODO: Implement actual ElevenLabs WebSocket connection
      // const ws = new WebSocket(`wss://api.elevenlabs.io/v1/convai/conversation/${convId}`)
      
    } catch (error) {
      console.error('ElevenLabs connection error:', error)
      setError('Failed to connect to voice interface')
    }
  }

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (interviewStatus === 'active') {
      interval = setInterval(() => {
        setTimeElapsed(prev => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [interviewStatus])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleEndInterview = () => {
    setInterviewStatus('ended')
    setTimeout(() => {
      navigate(`/feedback/${sessionId}`)
    }, 2000)
  }

  if (interviewStatus === 'connecting') {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="fixed inset-0 gradient-mesh opacity-10" />
        <div className="fixed inset-0 bg-bg-primary/90" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 text-center"
        >
          <GlassCard className="p-12 max-w-md">
            <div className="w-20 h-20 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <Bot className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Connecting to AI Interviewer</h2>
            <p className="text-white/80 mb-6">
              Please wait while we set up your personalized interview session...
            </p>
            <div className="space-y-2 text-sm text-white/60">
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full" />
                <span>Documents processed</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span>Initializing AI interviewer...</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    )
  }

  if (interviewStatus === 'ended') {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="fixed inset-0 gradient-mesh opacity-10" />
        <div className="fixed inset-0 bg-bg-primary/90" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 text-center"
        >
          <GlassCard className="p-12 max-w-md">
            <div className="w-20 h-20 bg-gradient-to-r from-success to-accent rounded-full flex items-center justify-center mx-auto mb-6">
              <Bot className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Interview Completed!</h2>
            <p className="text-white/80 mb-6">
              Great job! We're now analyzing your performance and preparing detailed feedback...
            </p>
            <div className="text-sm text-white/60">
              Redirecting to feedback page...
            </div>
          </GlassCard>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-indigo-900">
      {/* Header */}
      <div className="px-6 py-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gradient">AI Interview</span>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-white/80">
              <Clock className="w-5 h-5" />
              <span className="font-mono text-lg">{formatTime(timeElapsed)}</span>
            </div>
            <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${
              isConnected ? 'bg-success/20 text-success' : 'bg-error/20 text-error'
            }`}>
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-success' : 'bg-error'}`} />
              <span className="text-sm">{isConnected ? 'Connected' : 'Disconnected'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Main Interview Area */}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="w-32 h-32 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
              <Bot className="w-16 h-16 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-2">AI Interviewer</h2>
            <p className="text-white/60">Listening and ready to ask questions...</p>
          </motion.div>

          {/* Voice Visualization */}
          <div className="flex items-center space-x-2 mb-8">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1 bg-primary rounded-full"
                animate={{
                  height: [20, 40, 20],
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              />
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-4">
            <Button
              variant={isMuted ? 'outline' : 'secondary'}
              onClick={() => setIsMuted(!isMuted)}
              className="w-14 h-14 rounded-full p-0"
            >
              {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </Button>
            
            <Button
              variant="outline"
              className="w-14 h-14 rounded-full p-0 border-error text-error hover:bg-error hover:text-white"
              onClick={handleEndInterview}
            >
              <PhoneOff className="w-6 h-6" />
            </Button>
            
            <Button
              variant="secondary"
              className="w-14 h-14 rounded-full p-0"
            >
              <Volume2 className="w-6 h-6" />
            </Button>
          </div>
        </div>

        {/* Side Panel */}
        <div className="w-80 border-l border-white/10 p-6 space-y-6">
          {/* Question Progress */}
          <GlassCard className="p-4">
            <h3 className="font-semibold mb-4">Interview Progress</h3>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((num) => (
                <div key={num} className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    num < currentQuestion ? 'bg-success text-white' :
                    num === currentQuestion ? 'bg-primary text-white' :
                    'bg-white/10 text-white/40'
                  }`}>
                    {num}
                  </div>
                  <span className={`text-sm ${
                    num <= currentQuestion ? 'text-white' : 'text-white/40'
                  }`}>
                    Question {num}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Interview Tips */}
          <GlassCard className="p-4">
            <h3 className="font-semibold mb-4">💡 Interview Tips</h3>
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                <span>Speak clearly and at a moderate pace</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                <span>Use the STAR method for behavioral questions</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                <span>Take a moment to think before answering</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                <span>Ask clarifying questions if needed</span>
              </div>
            </div>
          </GlassCard>

          {/* Current Question Context */}
          <GlassCard className="p-4">
            <h3 className="font-semibold mb-4">Current Question</h3>
            <div className="text-sm text-white/80">
              <div className="mb-2">
                <span className="text-white/60">Type:</span> Technical
              </div>
              <div className="mb-2">
                <span className="text-white/60">Focus:</span> Problem Solving
              </div>
              <div>
                <span className="text-white/60">Time:</span> 3-5 minutes
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
