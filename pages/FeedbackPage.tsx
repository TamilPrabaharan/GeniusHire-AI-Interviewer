import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Download, 
  RotateCcw, 
  History, 
  TrendingUp, 
  Target,
  MessageSquare,
  Brain,
  Users,
  Star,
  Bot
} from 'lucide-react'
import Button from '@/components/ui/Button'
import GlassCard from '@/components/ui/GlassCard'
import { getScoreColor, getScoreGradient } from '@/lib/utils'

export default function FeedbackPage() {
  const { sessionId } = useParams()

  // Mock feedback data - will be replaced with real API call
  const feedback = {
    overall_assessment: "Strong technical performance with excellent problem-solving approach. Communication could be more structured.",
    overall_score: 8.5,
    category_scores: {
      technical_skills: 9,
      communication: 7,
      problem_solving: 9,
      cultural_fit: 8
    },
    strengths: [
      "Demonstrated deep understanding of data structures and algorithms",
      "Provided multiple solution approaches with clear trade-offs",
      "Asked clarifying questions before diving into solutions",
      "Showed strong debugging and optimization skills"
    ],
    improvement_areas: [
      "Structure responses using frameworks like STAR method",
      "Provide more context when explaining technical concepts",
      "Practice explaining complex ideas in simpler terms",
      "Work on maintaining eye contact during explanations"
    ],
    interview_tips: [
      "Start with a brief outline of your approach before coding",
      "Think out loud to show your problem-solving process",
      "Use concrete examples to illustrate abstract concepts",
      "Practice behavioral questions with specific examples",
      "Research the company culture and values beforehand"
    ],
    career_advice: "Focus on developing your communication skills to match your strong technical abilities. Consider taking on mentoring roles to practice explaining complex concepts."
  }

  const categories = [
    { key: 'technical_skills', label: 'Technical Skills', icon: Brain, color: 'text-primary' },
    { key: 'communication', label: 'Communication', icon: MessageSquare, color: 'text-accent' },
    { key: 'problem_solving', label: 'Problem Solving', icon: Target, color: 'text-success' },
    { key: 'cultural_fit', label: 'Cultural Fit', icon: Users, color: 'text-secondary' }
  ]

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
            Interview Feedback
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="w-20 h-20 bg-gradient-to-r from-success to-accent rounded-full flex items-center justify-center mx-auto mb-6">
            <Star className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-4">
            Interview <span className="text-gradient">Complete</span>!
          </h1>
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="text-6xl font-bold text-gradient">{feedback.overall_score}</div>
            <div className="text-white/60">
              <div className="text-lg">Overall Score</div>
              <div className="text-sm">out of 10</div>
            </div>
          </div>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            {feedback.overall_assessment}
          </p>
        </motion.div>

        {/* Performance Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {categories.map((category, index) => {
            const score = feedback.category_scores[category.key as keyof typeof feedback.category_scores]
            return (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
              >
                <GlassCard className={`p-6 bg-gradient-to-br ${getScoreGradient(score)}`}>
                  <div className="flex items-center justify-between mb-4">
                    <category.icon className={`w-8 h-8 ${category.color}`} />
                    <div className={`text-2xl font-bold ${getScoreColor(score)}`}>
                      {score}/10
                    </div>
                  </div>
                  <h3 className="font-semibold text-white">{category.label}</h3>
                  <div className="w-full bg-white/10 rounded-full h-2 mt-3">
                    <div
                      className={`h-2 rounded-full transition-all duration-1000 ${
                        score >= 8 ? 'bg-success' : score >= 6 ? 'bg-warning' : 'bg-error'
                      }`}
                      style={{ width: `${score * 10}%` }}
                    />
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Detailed Analysis */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Strengths */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="p-8 h-full">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-success/20 rounded-lg flex items-center justify-center mr-3">
                  <TrendingUp className="w-6 h-6 text-success" />
                </div>
                <h2 className="text-2xl font-bold">Your Strengths</h2>
              </div>
              <div className="space-y-4">
                {feedback.strengths.map((strength, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0" />
                    <p className="text-white/80">{strength}</p>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Improvement Areas */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="p-8 h-full">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-warning/20 rounded-lg flex items-center justify-center mr-3">
                  <Target className="w-6 h-6 text-warning" />
                </div>
                <h2 className="text-2xl font-bold">Areas for Improvement</h2>
              </div>
              <div className="space-y-4">
                {feedback.improvement_areas.map((area, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <div className="w-2 h-2 bg-warning rounded-full mt-2 flex-shrink-0" />
                    <p className="text-white/80">{area}</p>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Interview Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <GlassCard className="p-8">
            <h2 className="text-2xl font-bold mb-6">💡 Interview Tips for Next Time</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {feedback.interview_tips.map((tip, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-primary text-sm font-bold">{index + 1}</span>
                  </div>
                  <p className="text-white/80">{tip}</p>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Career Advice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-12"
        >
          <GlassCard className="p-8 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
            <h2 className="text-2xl font-bold mb-4">🚀 Career Development Advice</h2>
            <p className="text-white/80 text-lg leading-relaxed">{feedback.career_advice}</p>
          </GlassCard>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button size="lg" className="group">
            <Download className="w-5 h-5 mr-2" />
            Download PDF Report
          </Button>
          <Button variant="secondary" size="lg" className="group">
            <RotateCcw className="w-5 h-5 mr-2" />
            Start New Interview
          </Button>
          <Button variant="outline" size="lg" className="group">
            <History className="w-5 h-5 mr-2" />
            View History
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
