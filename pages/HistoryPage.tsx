import { motion } from 'framer-motion'
import { 
  Calendar, 
  Clock, 
  TrendingUp, 
  Eye, 
  Download,
  Filter,
  Search,
  Bot,
  Star,
  Target,
  BarChart3
} from 'lucide-react'
import Button from '@/components/ui/Button'
import GlassCard from '@/components/ui/GlassCard'
import Input from '@/components/ui/Input'
import { formatDate, getScoreColor } from '@/lib/utils'

export default function HistoryPage() {
  // Mock data - will be replaced with real API calls
  const stats = {
    totalInterviews: 5,
    averageScore: 8.2,
    improvement: '+15%',
    bestCategory: 'Technical Skills'
  }

  const interviews = [
    {
      id: '1',
      role: 'Senior Software Engineer',
      company: 'TechCorp Inc.',
      date: '2024-01-15T10:00:00Z',
      duration: 1800, // 30 minutes
      overallScore: 8.5,
      categoryScores: {
        technical: 9,
        communication: 7,
        problemSolving: 9,
        culturalFit: 8
      },
      status: 'completed'
    },
    {
      id: '2',
      role: 'Full Stack Developer',
      company: 'StartupXYZ',
      date: '2024-01-10T14:30:00Z',
      duration: 1500,
      overallScore: 7.8,
      categoryScores: {
        technical: 8,
        communication: 7,
        problemSolving: 8,
        culturalFit: 8
      },
      status: 'completed'
    },
    {
      id: '3',
      role: 'Frontend Developer',
      company: 'DesignStudio',
      date: '2024-01-05T09:15:00Z',
      duration: 1200,
      overallScore: 8.9,
      categoryScores: {
        technical: 9,
        communication: 8,
        problemSolving: 9,
        culturalFit: 9
      },
      status: 'completed'
    }
  ]

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    return `${minutes} min`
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
            Interview History
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">
            Your Interview <span className="text-gradient">Journey</span>
          </h1>
          <p className="text-xl text-white/80">
            Track your progress and see how you've improved over time
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
        >
          <GlassCard className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mx-auto mb-3">
              <BarChart3 className="w-6 h-6 text-primary" />
            </div>
            <div className="text-3xl font-bold text-primary mb-1">{stats.totalInterviews}</div>
            <div className="text-white/60 text-sm">Interviews Completed</div>
          </GlassCard>

          <GlassCard className="p-6 text-center">
            <div className="w-12 h-12 bg-success/20 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Star className="w-6 h-6 text-success" />
            </div>
            <div className="text-3xl font-bold text-success mb-1">{stats.averageScore}</div>
            <div className="text-white/60 text-sm">Average Score</div>
          </GlassCard>

          <GlassCard className="p-6 text-center">
            <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <div className="text-3xl font-bold text-accent mb-1">{stats.improvement}</div>
            <div className="text-white/60 text-sm">Skill Improvement</div>
          </GlassCard>

          <GlassCard className="p-6 text-center">
            <div className="w-12 h-12 bg-warning/20 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Target className="w-6 h-6 text-warning" />
            </div>
            <div className="text-3xl font-bold text-warning mb-1">Tech</div>
            <div className="text-white/60 text-sm">Best Category</div>
          </GlassCard>
        </motion.div>

        {/* Progress Chart Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <GlassCard className="p-8">
            <h2 className="text-2xl font-bold mb-6">Performance Trend</h2>
            <div className="h-64 flex items-center justify-center border-2 border-dashed border-white/20 rounded-xl">
              <div className="text-center text-white/60">
                <BarChart3 className="w-12 h-12 mx-auto mb-3" />
                <p>Interactive chart showing score progression over time</p>
                <p className="text-sm mt-2">Chart component will be implemented here</p>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          <div className="flex-1">
            <Input
              placeholder="Search by role or company..."
              icon={<Search className="w-5 h-5" />}
            />
          </div>
          <Button variant="secondary" className="sm:w-auto">
            <Filter className="w-5 h-5 mr-2" />
            Filter
          </Button>
        </motion.div>

        {/* Interview List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-bold">Recent Interviews</h2>
          
          {interviews.map((interview, index) => (
            <motion.div
              key={interview.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <GlassCard className="p-6 hover-lift">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                  <div className="flex-1 mb-4 lg:mb-0">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-semibold mb-1">{interview.role}</h3>
                        <p className="text-white/60">{interview.company}</p>
                      </div>
                      <div className={`text-2xl font-bold ${getScoreColor(interview.overallScore)}`}>
                        {interview.overallScore}/10
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-6 text-sm text-white/60 mb-4">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(interview.date)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{formatDuration(interview.duration)}</span>
                      </div>
                    </div>

                    {/* Category Scores */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-lg font-semibold text-primary">
                          {interview.categoryScores.technical}/10
                        </div>
                        <div className="text-xs text-white/60">Technical</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-accent">
                          {interview.categoryScores.communication}/10
                        </div>
                        <div className="text-xs text-white/60">Communication</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-success">
                          {interview.categoryScores.problemSolving}/10
                        </div>
                        <div className="text-xs text-white/60">Problem Solving</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-secondary">
                          {interview.categoryScores.culturalFit}/10
                        </div>
                        <div className="text-xs text-white/60">Cultural Fit</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 lg:ml-6">
                    <Button variant="secondary" size="sm" className="group">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm" className="group">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Load More */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <Button variant="secondary" size="lg">
            Load More Interviews
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
