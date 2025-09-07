import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Bot, 
  Upload, 
  History, 
  BarChart3, 
  Phone, 
  MessageCircle,
  CheckCircle,
  Clock,
  Target,
  TrendingUp,
  Star
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import Button from '@/components/ui/Button'
import GlassCard from '@/components/ui/GlassCard'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function Dashboard() {
  const { user, userProfile, loading, signOut } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  const hasInterviewAccess = userProfile?.has_access || false
  const attemptsUsed = userProfile?.interview_attempts_used || 0
  const maxAttempts = userProfile?.max_attempts || 3
  const remainingAttempts = maxAttempts - attemptsUsed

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
          
          <div className="flex items-center space-x-4">
            <span className="text-white/60">Welcome, {userProfile?.full_name || user?.email}</span>
            <Button variant="ghost" onClick={signOut}>
              Sign Out
            </Button>
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {!hasInterviewAccess ? (
          // Pending Access State
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <GlassCard className="p-12 text-center">
              <div className="w-24 h-24 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-8 animate-float">
                <Bot className="w-12 h-12 text-white" />
              </div>
              
              <h1 className="text-4xl font-bold mb-4">
                Welcome to <span className="text-gradient">AI Interview</span>!
              </h1>
              <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
                You're one step away from practicing with our AI interviewer and transforming your interview skills.
              </p>

              <GlassCard className="p-8 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border-primary/30 mb-8">
                <h2 className="text-2xl font-bold mb-6 text-gradient">🚀 Ready to unlock AI Interview access?</h2>
                <p className="text-white/80 mb-6">Contact us to get started:</p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                  <Button className="group">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    WhatsApp: +91 9842559539
                  </Button>
                  <Button variant="secondary" className="group">
                    <Phone className="w-5 h-5 mr-2" />
                    Call: +91 9842559539
                  </Button>
                </div>

                <div className="text-sm text-white/60">
                  Once approved, you'll get full access to all features below
                </div>
              </GlassCard>

              <div className="grid md:grid-cols-3 gap-6">
                <GlassCard className="p-6">
                  <CheckCircle className="w-8 h-8 text-success mb-4" />
                  <h3 className="font-semibold mb-2">AI-powered interview sessions</h3>
                  <p className="text-white/60 text-sm">Practice with our advanced AI interviewer</p>
                </GlassCard>
                <GlassCard className="p-6">
                  <BarChart3 className="w-8 h-8 text-accent mb-4" />
                  <h3 className="font-semibold mb-2">Detailed performance feedback</h3>
                  <p className="text-white/60 text-sm">Get comprehensive analysis and scoring</p>
                </GlassCard>
                <GlassCard className="p-6">
                  <Target className="w-8 h-8 text-warning mb-4" />
                  <h3 className="font-semibold mb-2">Career improvement recommendations</h3>
                  <p className="text-white/60 text-sm">Personalized tips for your growth</p>
                </GlassCard>
              </div>
            </GlassCard>
          </motion.div>
        ) : (
          // Active Access State
          <div className="space-y-8">
            {/* Welcome Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="text-4xl font-bold mb-4">
                Welcome back, <span className="text-gradient">{userProfile?.full_name?.split(' ')[0]}</span>!
              </h1>
              <p className="text-xl text-white/80">
                Ready to practice your next interview?
              </p>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              <GlassCard className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">{remainingAttempts}</div>
                <div className="text-white/60 text-sm">Interviews Remaining</div>
              </GlassCard>
              <GlassCard className="p-6 text-center">
                <div className="text-3xl font-bold text-success mb-2">{attemptsUsed}</div>
                <div className="text-white/60 text-sm">Completed</div>
              </GlassCard>
              <GlassCard className="p-6 text-center">
                <div className="text-3xl font-bold text-warning mb-2">8.5</div>
                <div className="text-white/60 text-sm">Avg Score</div>
              </GlassCard>
              <GlassCard className="p-6 text-center">
                <div className="text-3xl font-bold text-accent mb-2">+15%</div>
                <div className="text-white/60 text-sm">Improvement</div>
              </GlassCard>
            </motion.div>

            {/* Main Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid md:grid-cols-2 gap-8"
            >
              {/* Start New Interview */}
              <GlassCard className="p-8 hover-lift">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center mr-4">
                    <Upload className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Start New Interview</h3>
                    <p className="text-white/60">Upload documents and begin practice</p>
                  </div>
                </div>
                <Link to="/upload">
                  <Button 
                    className="w-full" 
                    disabled={remainingAttempts <= 0}
                  >
                    {remainingAttempts > 0 ? 'Upload Documents' : 'No Attempts Remaining'}
                  </Button>
                </Link>
              </GlassCard>

              {/* View History */}
              <GlassCard className="p-8 hover-lift">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-accent to-success rounded-xl flex items-center justify-center mr-4">
                    <History className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Interview History</h3>
                    <p className="text-white/60">Review past performances</p>
                  </div>
                </div>
                <Link to="/history">
                  <Button variant="secondary" className="w-full">
                    View History
                  </Button>
                </Link>
              </GlassCard>
            </motion.div>

            {/* Recent Activity */}
            {attemptsUsed > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
                <div className="space-y-4">
                  <GlassCard className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-success/20 rounded-lg flex items-center justify-center mr-4">
                          <CheckCircle className="w-5 h-5 text-success" />
                        </div>
                        <div>
                          <h4 className="font-semibold">Software Engineer Interview</h4>
                          <p className="text-white/60 text-sm">Completed 2 days ago</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-success">8.5/10</div>
                        <div className="text-white/60 text-sm">Overall Score</div>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              </motion.div>
            )}

            {/* Progress Tracking */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-2xl font-bold mb-6">Your Progress</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <GlassCard className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold">Technical Skills</h4>
                    <TrendingUp className="w-5 h-5 text-success" />
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2 mb-2">
                    <div className="bg-success h-2 rounded-full" style={{ width: '85%' }} />
                  </div>
                  <div className="text-sm text-white/60">85% - Excellent</div>
                </GlassCard>

                <GlassCard className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold">Communication</h4>
                    <Star className="w-5 h-5 text-warning" />
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2 mb-2">
                    <div className="bg-warning h-2 rounded-full" style={{ width: '75%' }} />
                  </div>
                  <div className="text-sm text-white/60">75% - Good</div>
                </GlassCard>

                <GlassCard className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold">Problem Solving</h4>
                    <Target className="w-5 h-5 text-accent" />
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2 mb-2">
                    <div className="bg-accent h-2 rounded-full" style={{ width: '90%' }} />
                  </div>
                  <div className="text-sm text-white/60">90% - Outstanding</div>
                </GlassCard>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}
